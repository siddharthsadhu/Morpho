import type { NormalizedJob } from "./types";

type AidevjobsJob = {
  id: string;
  title: string;
  company: string;
  location: string | null;
  description: string;
  url: string;
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string | null;
  employment_type: string | null;
  tags: string[];
  created_at: string;
};

type AidevjobsResponse = {
  jobs: AidevjobsJob[];
  total: number;
};

export async function searchJobs(
  jobTitle: string,
  location: string,
): Promise<NormalizedJob[]> {
  try {
    const params = new URLSearchParams({
      q: jobTitle,
      limit: "30",
    });

    if (location) {
      params.set("location", location);
    }

    const response = await fetch(
      `https://aidevboard.com/api/v1/jobs?${params.toString()}`,
      {
        headers: {
          "User-Agent": "JobPilot/1.0",
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(8000),
      },
    );

    if (!response.ok) {
      console.error(
        `[aidevjobs] API error: ${response.status} ${response.statusText}`,
      );
      return [];
    }

    const data = (await response.json()) as AidevjobsResponse;
    const jobs = data.jobs ?? [];

    return jobs.map((job) => ({
      id: `aidevjobs:${job.id}`,
      source: "aidevjobs",
      title: job.title,
      company: job.company,
      location: job.location || null,
      description: job.description || "",
      url: job.url,
      source_url: job.url,
      salary_min: job.salary_min,
      salary_max: job.salary_max,
      salary_currency: job.salary_currency,
      job_type: job.employment_type || null,
      tags: job.tags ?? [],
      published_at: job.created_at || null,
    }));
  } catch (error) {
    console.error("[aidevjobs] Search failed:", error);
    return [];
  }
}
