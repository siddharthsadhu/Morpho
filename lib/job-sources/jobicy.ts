import type { NormalizedJob } from "./types";

type JobicyJob = {
  id: number;
  url: string;
  jobTitle: string;
  companyName: string;
  companyLogo: string | null;
  jobIndustry: string[];
  jobType: string[];
  jobGeo: string;
  jobLevel: string;
  jobExcerpt: string;
  jobDescription: string;
  pubDate: string;
  salaryMin: number | null;
  salaryMax: number | null;
  salaryCurrency: string | null;
  salaryPeriod: string | null;
};

type JobicyResponse = {
  jobs: JobicyJob[];
};

export async function searchJobs(
  jobTitle: string,
  _location: string,
): Promise<NormalizedJob[]> {
  const params = new URLSearchParams({
    tag: jobTitle,
    count: "50",
  });

  const response = await fetch(
    `https://jobicy.com/api/v2/remote-jobs?${params.toString()}`,
    {
      headers: { "User-Agent": "JobPilot/1.0" },
      signal: AbortSignal.timeout(8000),
    },
  );

  if (!response.ok) {
    console.error(
      `[jobicy] API error: ${response.status} ${response.statusText}`,
    );
    return [];
  }

  const data = (await response.json()) as JobicyResponse;
  const jobs = data.jobs ?? [];

  return jobs.map((job) => ({
    id: `jobicy:${job.id}`,
    source: "jobicy",
    title: job.jobTitle,
    company: job.companyName,
    location: job.jobGeo || null,
    description: job.jobDescription || job.jobExcerpt || "",
    url: job.url,
    source_url: job.url,
    salary_min: job.salaryMin,
    salary_max: job.salaryMax,
    salary_currency: job.salaryCurrency,
    job_type: job.jobType?.[0] ?? null,
    tags: job.jobIndustry ?? [],
    published_at: job.pubDate || null,
  }));
}
