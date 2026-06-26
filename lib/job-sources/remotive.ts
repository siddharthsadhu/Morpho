import type { NormalizedJob } from "./types";

type RemotiveJob = {
  id: number;
  url: string;
  title: string;
  company_name: string;
  category: string;
  job_type: string;
  publication_date: string;
  salary: string;
  description: string;
  candidate_required_location: string;
  tags: string[];
};

type RemotiveResponse = {
  jobs: RemotiveJob[];
  "job-count": number;
};

export async function searchJobs(
  jobTitle: string,
  location: string,
): Promise<NormalizedJob[]> {
  const params = new URLSearchParams({
    search: jobTitle,
    limit: "50",
  });

  // Remotive's API doesn't support location-based search.
  // When a location is provided, filter by software-dev category
  // as a reasonable approximation for tech roles.
  if (location) {
    params.set("category", "software-dev");
  }

  const response = await fetch(
    `https://remotive.com/api/remote-jobs?${params.toString()}`,
    {
      headers: { "User-Agent": "JobPilot/1.0" },
      signal: AbortSignal.timeout(8000),
    },
  );

  if (!response.ok) {
    console.error(
      `[remotive] API error: ${response.status} ${response.statusText}`,
    );
    return [];
  }

  const data = (await response.json()) as RemotiveResponse;
  const jobs = data.jobs ?? [];

  // Parse salary string like "$100k - $150k" or "$100K/yr"
  function parseSalary(salary: string): {
    min: number | null;
    max: number | null;
  } {
    if (!salary) return { min: null, max: null };
    const cleaned = salary.replace(/[$,]/g, "").toLowerCase();
    const parts = cleaned.match(/(\d+)/g);
    if (!parts) return { min: null, max: null };
    const nums = parts.map((p) => {
      const val = parseInt(p, 10);
      // If it's like 100k, multiply by 1000
      return cleaned.includes("k") ? val * 1000 : val;
    });
    return { min: nums[0] ?? null, max: nums[1] ?? null };
  }

  return jobs.map((job) => {
    const salary = parseSalary(job.salary);
    return {
      id: `remotive:${job.id}`,
      source: "remotive",
      title: job.title,
      company: job.company_name,
      location: job.candidate_required_location || null,
      description: job.description || "",
      url: job.url,
      source_url: job.url,
      salary_min: salary.min,
      salary_max: salary.max,
      salary_currency: "USD",
      job_type: job.job_type || null,
      tags: job.tags ?? [],
      published_at: job.publication_date || null,
    };
  });
}
