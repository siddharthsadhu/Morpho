import type { NormalizedJob } from "./types";
import { searchJobs as searchArbeitnow } from "./arbeitnow";
import { searchJobs as searchRemoteok } from "./remoteok";
import { searchJobs as searchJobicy } from "./jobicy";
import { searchJobs as searchHimalayas } from "./himalayas";
import { searchJobs as searchRemotive } from "./remotive";
import { searchJobs as searchLinkedin } from "./linkedin";
import { searchJobs as searchAidevjobs } from "./aidevjobs";
import { searchJobs as searchJobdatalake } from "./jobdatalake";
import { searchJobs as searchAdzuna, type AdzunaJob } from "@/lib/adzuna";

export type { NormalizedJob } from "./types";

export const SOURCE_DISPLAY_NAMES: Record<string, string> = {
  arbeitnow: "Arbeitnow",
  remoteok: "RemoteOK",
  jobicy: "Jobicy",
  himalayas: "Himalayas",
  remotive: "Remotive",
  linkedin: "LinkedIn",
  aidevjobs: "AI Dev Jobs",
  jobdatalake: "JobDataLake",
  adzuna: "Adzuna",
};

const SOURCES: {
  name: string;
  search: (jobTitle: string, location: string) => Promise<NormalizedJob[]>;
}[] = [
  { name: "arbeitnow", search: searchArbeitnow },
  { name: "remoteok", search: searchRemoteok },
  { name: "jobicy", search: searchJobicy },
  { name: "himalayas", search: searchHimalayas },
  { name: "remotive", search: searchRemotive },
  { name: "linkedin", search: searchLinkedin },
  { name: "aidevjobs", search: searchAidevjobs },
  { name: "jobdatalake", search: searchJobdatalake },
];

function normalizeAdzunaJob(job: AdzunaJob): NormalizedJob {
  return {
    id: `adzuna:${job.id}`,
    source: "adzuna",
    title: job.title,
    company: job.company.display_name,
    location: job.location.display_name,
    description: job.description,
    url: job.redirect_url,
    source_url: job.redirect_url,
    salary_min: job.salary_min ?? null,
    salary_max: job.salary_max ?? null,
    salary_currency: "USD",
    job_type: job.contract_type ?? null,
    tags: [job.category.tag],
    published_at: job.created || null,
  };
}

/**
 * Call all job sources in parallel and merge results.
 * Uses Promise.allSettled so one failing source doesn't block others.
 * Deduplicates by normalized (title + company) combination.
 */
export async function searchAllSources(
  jobTitle: string,
  location: string,
): Promise<{
  jobs: NormalizedJob[];
  sourceCounts: Record<string, number>;
  errors: string[];
}> {
  const sources = [
    ...SOURCES.map((s) => ({
      name: s.name,
      promise: s
        .search(jobTitle, location)
        .then((jobs) => ({ name: s.name, jobs })),
    })),
    // Include Adzuna as well
    {
      name: "adzuna",
      promise: searchAdzuna(jobTitle, location).then((jobs) => ({
        name: "adzuna",
        jobs: jobs.map(normalizeAdzunaJob),
      })),
    },
  ];

  const results = await Promise.allSettled(
    sources.map((s) => s.promise),
  );

  const allJobs: NormalizedJob[] = [];
  const sourceCounts: Record<string, number> = {};
  const errors: string[] = [];

  for (const result of results) {
    if (result.status === "fulfilled") {
      const { name, jobs } = result.value;
      allJobs.push(...jobs);
      sourceCounts[name] = jobs.length;
    } else {
      // Extract source name from the error context
      const errMsg = result.reason?.message ?? String(result.reason);
      errors.push(errMsg);
    }
  }

  // Deduplicate by title + company (case insensitive)
  const seen = new Set<string>();
  const deduplicated: NormalizedJob[] = [];

  for (const job of allJobs) {
    const key = `${(job.title ?? "").toLowerCase()}|${(job.company ?? "").toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    deduplicated.push(job);
  }

  return { jobs: deduplicated, sourceCounts, errors };
}
