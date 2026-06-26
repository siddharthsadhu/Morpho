import type { NormalizedJob } from "./types";

type ArbeitnowJob = {
  slug: string;
  title: string;
  company_name: string;
  location: string;
  description: string;
  url: string;
  remote: boolean;
  tags: string[];
  job_types: string[];
  salary_min: number | null;
  salary_max: number | null;
  currency: string | null;
  created_at: string;
};

type ArbeitnowResponse = {
  data: ArbeitnowJob[];
  meta?: {
    count: number;
  };
};

export async function searchJobs(
  jobTitle: string,
  location: string,
): Promise<NormalizedJob[]> {
  const params = new URLSearchParams({
    search: jobTitle,
  });

  if (location) {
    params.set("location", location);
  }

  const response = await fetch(
    `https://www.arbeitnow.com/api/job-board-api?${params.toString()}`,
    {
      headers: { "User-Agent": "JobPilot/1.0" },
      signal: AbortSignal.timeout(8000),
    },
  );

  if (!response.ok) {
    console.error(
      `[arbeitnow] API error: ${response.status} ${response.statusText}`,
    );
    return [];
  }

  const data = (await response.json()) as ArbeitnowResponse;
  const jobs = data.data ?? [];

  return jobs.map((job) => ({
    id: `arbeitnow:${job.slug}`,
    source: "arbeitnow",
    title: job.title,
    company: job.company_name,
    location: job.location || null,
    description: job.description,
    url: job.url,
    source_url: job.url,
    salary_min: job.salary_min,
    salary_max: job.salary_max,
    salary_currency: job.currency,
    job_type: job.job_types?.[0] ?? null,
    tags: job.tags ?? [],
    published_at: job.created_at || null,
  }));
}
