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
import { SOURCE_DISPLAY_NAMES } from "@/lib/job-sources";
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
  const [search, setSearch] = useState("");
  const [matchFilter, setMatchFilter] = usePersistentState<MatchFilter>("morpho.filter.match", "all");
  const [sortOption, setSortOption] = usePersistentState<SortOption>("morpho.filter.sort", "score");
  const [workMode, setWorkMode] = usePersistentState<WorkModeFilter>("morpho.filter.workMode", "any");
  const [level, setLevel] = usePersistentState<LevelFilter>("morpho.filter.level", "any");
  const [jobType, setJobType] = usePersistentState<JobTypeFilter>("morpho.filter.jobType", "any");
  const [currentPage, setCurrentPage] = useState(1);

  const cacheRef = useRef<Map<string, FetchState>>(new Map());

  const [debouncedSearch, setDebouncedSearch] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), FILTER_DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [search]);

  const cacheKey = useCallback((search: string, match: MatchFilter, sort: SortOption, page: number, wm: string, lv: string, jt: string) =>
    `${match}|${sort}|${page}|${search}|${wm}|${lv}|${jt}`, []);

  const fetchJobs = useCallback(async (search: string, match: MatchFilter, sort: SortOption, page: number, opts: { silent?: boolean } = {}) => {
    const key = cacheKey(search, match, sort, page, workMode, level, jobType);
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
    } catch (e) {
      console.error("[FindJobsClient] fetch failed", e);
    } finally { if (!opts.silent) setIsFetching(false); }
  }, [cacheKey, workMode, level, jobType]);

  const isFirstRender = useRef(true);
  useEffect(() => {
    void fetchJobs(debouncedSearch, matchFilter, sortOption, currentPage, { silent: isFirstRender.current });
    isFirstRender.current = false;
  }, [debouncedSearch, matchFilter, sortOption, currentPage, workMode, level, jobType, fetchJobs]);

  async function handleSearch(jobTitle: string, location: string) {
    setIsSearching(true);
    setSuccessMessage(null);
    setJobs([]); // Clear old results immediately
    setTotalCount(0);
    try {
      const res = await fetch("/api/agent/find", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ jobTitle, location }) });
      const json = (await res.json()) as { success: boolean; data?: { jobs: Job[]; successMessage: string }; error?: string };
      if (!res.ok || !json.success) {
        const errorMsg = json.error ?? "Something went wrong. Please try again.";
        // Add context for common errors
        const enhanced = errorMsg.includes("Failed to save jobs")
          ? errorMsg + " This may be a temporary issue — try again in a moment."
          : errorMsg;
        setSuccessMessage(enhanced);
        setTotalCount(0);
        return;
      }
      if (json.data) {
        setSuccessMessage(json.data.successMessage);
        setCurrentPage(1);
        setSearch("");
        setDebouncedSearch("");
        cacheRef.current.clear();
        await fetchJobs("", matchFilter, sortOption, 1);
      }
    } catch (e) {
      console.error("[FindJobsClient] search failed", e);
      setSuccessMessage("Network error. Please check your connection and try again.");
      setTotalCount(0);
    } finally { setIsSearching(false); }
  }

  function handleFilterChange<T>(setter: (v: T) => void) { return (value: T) => { setter(value); setCurrentPage(1); }; }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="flex flex-col gap-6">
      <SearchControls onSearch={handleSearch} isSearching={isSearching} successMessage={successMessage} />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="flex flex-col gap-4">
        <JobFilters search={search} onSearchChange={setSearch} matchFilter={matchFilter} onMatchFilterChange={handleFilterChange(setMatchFilter)} sortOption={sortOption} onSortOptionChange={handleFilterChange(setSortOption)} workMode={workMode} onWorkModeChange={handleFilterChange(setWorkMode)} level={level} onLevelChange={handleFilterChange(setLevel)} jobType={jobType} onJobTypeChange={handleFilterChange(setJobType)} />
        <ErrorBoundary label="the job list">
          <JobsTable jobs={jobs} isLoading={isFetching} />
        </ErrorBoundary>
        <JobsPagination currentPage={currentPage} totalCount={totalCount} pageSize={PAGE_SIZE} onPageChange={setCurrentPage} />
        {totalCount > 0 && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-xs text-text-muted">Jobs from {Object.values(SOURCE_DISPLAY_NAMES).join(", ")}</motion.p>}
      </motion.div>
    </motion.div>
  );
}