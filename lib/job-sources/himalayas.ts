import type { NormalizedJob } from "./types";

type HimalayasJob = {
  guid: string;
  title: string;
  companyName: string;
  companySlug: string;
  locationRestrictions: string[];
  description: string;
  applicationLink: string;
  employmentType: string;
  minSalary: number | null;
  maxSalary: number | null;
  currency: string | null;
  updatedAt: string;
};

type HimalayasResponse = {
  jobs: HimalayasJob[];
  totalCount: number;
};

export async function searchJobs(
  jobTitle: string,
  _location: string,
): Promise<NormalizedJob[]> {
  const params = new URLSearchParams({
    q: jobTitle,
    limit: "20",
  });

  const response = await fetch(
    `https://himalayas.app/jobs/api?${params.toString()}`,
    {
      headers: { "User-Agent": "JobPilot/1.0" },
      signal: AbortSignal.timeout(8000),
    },
  );

  if (!response.ok) {
    console.error(
      `[himalayas] API error: ${response.status} ${response.statusText}`,
    );
    return [];
  }

  const data = (await response.json()) as HimalayasResponse;
  const jobs = data.jobs ?? [];

  return jobs.map((job) => ({
    id: `himalayas:${job.guid}`,
    source: "himalayas",
    title: job.title,
    company: job.companyName,
    location: job.locationRestrictions?.join(", ") || null,
    description: job.description || "",
    url: job.applicationLink,
    source_url: job.companySlug ? `https://himalayas.app/jobs/${job.companySlug}` : "",
    salary_min: job.minSalary,
    salary_max: job.maxSalary,
    salary_currency: job.currency,
    job_type: job.employmentType || null,
    tags: [],
    published_at: job.updatedAt || null,
  }));
}
