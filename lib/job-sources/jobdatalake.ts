import type { NormalizedJob } from "./types";

type JobdatalakeJob = {
  id: string;
  title: string;
  company_name: string;
  locations: string[];
  description: string;
  url: string;
  apply_url: string | null;
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string | null;
  employment_type: string | null;
  skills: string[];
  published_at: string;
};

type JobdatalakeResponse = {
  jobs: JobdatalakeJob[];
  page: number;
  per_page: number;
  found: number;
};

export async function searchJobs(
  jobTitle: string,
  location: string,
): Promise<NormalizedJob[]> {
  const apiKey = process.env.JOBDATALAKE_API_KEY;
  if (!apiKey) {
    console.warn(
      "[jobdatalake] JOBDATALAKE_API_KEY not set — skipping source",
    );
    return [];
  }

  try {
    const params = new URLSearchParams({
      q: jobTitle,
      per_page: "25",
      job_function: "eng,data",
    });

    if (location) {
      params.set("countries", location);
    }

    const response = await fetch(
      `https://api.jobdatalake.com/v1/jobs?${params.toString()}`,
      {
        headers: {
          "X-API-Key": apiKey,
          "User-Agent": "JobPilot/1.0",
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(8000),
      },
    );

    if (!response.ok) {
      console.error(
        `[jobdatalake] API error: ${response.status} ${response.statusText}`,
      );
      return [];
    }

    const data = (await response.json()) as JobdatalakeResponse;
    const jobs = data.jobs ?? [];

    return jobs.map((job) => ({
      id: `jobdatalake:${job.id}`,
      source: "jobdatalake",
      title: job.title,
      company: job.company_name,
      location: job.locations?.join(", ") || null,
      description: job.description || "",
      url: job.apply_url || job.url,
      source_url: job.url,
      salary_min: job.salary_min,
      salary_max: job.salary_max,
      salary_currency: job.salary_currency,
      job_type: job.employment_type || null,
      tags: job.skills ?? [],
      published_at: job.published_at || null,
    }));
  } catch (error) {
    console.error("[jobdatalake] Search failed:", error);
    return [];
  }
}
