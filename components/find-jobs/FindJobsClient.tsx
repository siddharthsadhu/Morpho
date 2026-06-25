"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

import { SearchControls } from "@/components/find-jobs/SearchControls";
import {
  JobFilters,
  type MatchFilter,
  type SortOption,
  type WorkModeFilter,
  type LevelFilter,
  type JobTypeFilter,
} from "@/components/find-jobs/JobFilters";
import { JobsTable } from "@/components/find-jobs/JobsTable";
import { JobsPagination } from "@/components/find-jobs/JobsPagination";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { usePersistentState } from "@/lib/use-persistent-state";
import type { Job } from "@/types";

const PAGE_SIZE = 20;
const FILTER_DEBOUNCE_MS = 250;

type Props = {
  initialJobs: Job[];
  initialTotalCount: number;
};

type FetchState = {
  jobs: Job[];
  totalCount: number;
};

export function FindJobsClient({ initialJobs, initialTotalCount }: Props) {
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [totalCount, setTotalCount] = useState(initialTotalCount);
  const [isSearching, setIsSearching] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [filterSearch, setFilterSearch] = usePersistentState<string>("morpho.filter.search", "");
  const [matchFilter, setMatchFilter] = usePersistentState<MatchFilter>("morpho.filter.match", "all");
  const [sortOption, setSortOption] = usePersistentState<SortOption>("morpho.filter.sort", "score");
  const [workMode, setWorkMode] = usePersistentState<WorkModeFilter>("morpho.filter.workMode", "any");
  const [level, setLevel] = usePersistentState<LevelFilter>("morpho.filter.level", "any");
  const [jobType, setJobType] = usePersistentState<JobTypeFilter>("morpho.filter.jobType", "any");
  const [currentPage, setCurrentPage] = useState(1);

  const cacheRef = useRef<Map<string, FetchState>>(new Map());

  const [debouncedFilter, setDebouncedFilter] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setDebouncedFilter(filterSearch), FILTER_DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [filterSearch]);

  const cacheKey = useCallback((search: string, match: MatchFilter, sort: SortOption, page: number) =>
    `${match}|${sort}|${page}|${search}`, []);

  const fetchJobs = useCallback(async (search: string, match: MatchFilter, sort: SortOption, page: number, opts: { silent?: boolean } = {}) => {
    const key = cacheKey(search, match, sort, page);
    const cached = cacheRef.current.get(key);
    if (cached) {
      setJobs(cached.jobs);
      setTotalCount(cached.totalCount);
      return;
    }

    if (!opts.silent) setIsFetching(true);
    try {
      const params = new URLSearchParams({ search, matchFilter: match, sortOption: sort, workMode, level, jobType, page: String(page) });
      const res = await fetch(`/api/jobs?${params.toString()}`);
      const json = (await res.json()) as { success: boolean; data?: { jobs: Job[]; totalCount: number; page: number }; error?: string };
      if (json.success && json.data) {
        setJobs(json.data.jobs);
        setTotalCount(json.data.totalCount);
        cacheRef.current.set(key, { jobs: json.data.jobs, totalCount: json.data.totalCount });
      }
    } catch { } finally { if (!opts.silent) setIsFetching(false); }
  }, [cacheKey, workMode, level, jobType]);

  const isFirstRender = useRef(true);
  useEffect(() => {
    void fetchJobs(debouncedFilter, matchFilter, sortOption, currentPage, { silent: isFirstRender.current });
    isFirstRender.current = false;
  }, [debouncedFilter, matchFilter, sortOption, currentPage, workMode, level, jobType, fetchJobs]);

  async function handleSearch(jobTitle: string, location: string) {
    setIsSearching(true);
    setSuccessMessage(null);
    try {
      const res = await fetch("/api/agent/find", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ jobTitle, location }) });
      const json = (await res.json()) as { success: boolean; data?: { jobs: Job[]; successMessage: string }; error?: string };
      if (!res.ok || !json.success) { setSuccessMessage(json.error ?? "Something went wrong. Please try again."); return; }
      if (json.data) {
        setSuccessMessage(json.data.successMessage);
        setCurrentPage(1);
        cacheRef.current.clear();
        await fetchJobs(filterSearch, matchFilter, sortOption, 1);
      }
    } catch { setSuccessMessage("Network error. Please check your connection and try again."); } finally { setIsSearching(false); }
  }

  function handleFilterChange<T>(setter: (v: T) => void) { return (value: T) => { setter(value); setCurrentPage(1); }; }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="flex flex-col gap-6">
      <SearchControls onSearch={handleSearch} isSearching={isSearching} successMessage={successMessage} />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="flex flex-col gap-4">
        <JobFilters search={filterSearch} onSearchChange={setFilterSearch} matchFilter={matchFilter} onMatchFilterChange={handleFilterChange(setMatchFilter)} sortOption={sortOption} onSortOptionChange={handleFilterChange(setSortOption)} workMode={workMode} onWorkModeChange={handleFilterChange(setWorkMode)} level={level} onLevelChange={handleFilterChange(setLevel)} jobType={jobType} onJobTypeChange={handleFilterChange(setJobType)} />
        <ErrorBoundary label="the job list">
          <JobsTable jobs={jobs} isLoading={isFetching} />
        </ErrorBoundary>
        <JobsPagination currentPage={currentPage} totalCount={totalCount} pageSize={PAGE_SIZE} onPageChange={setCurrentPage} />
        {totalCount > 0 && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-xs text-text-muted">Jobs from Arbeitnow, RemoteOK, Jobicy, Himalayas, Remotive, LinkedIn, AI Dev Jobs, JobDataLake</motion.p>}
      </motion.div>
    </motion.div>
  );
}