import type { NormalizedJob } from "./types";

type RemoteokJob = {
  id: string;
  slug: string;
  company: string;
  position: string;
  description: string;
  location: string;
  tags: string[];
  date: string;
  apply_url: string;
  salary_min: number | null;
  salary_max: number | null;
  currency: string;
};

export async function searchJobs(
  jobTitle: string,
  _location: string,
): Promise<NormalizedJob[]> {
  const response = await fetch("https://remoteok.com/api", {
    headers: { "User-Agent": "JobPilot/1.0" },
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    console.error(
      `[remoteok] API error: ${response.status} ${response.statusText}`,
    );
    return [];
  }

  const data = (await response.json()) as (RemoteokJob | Record<string, unknown>)[];

  // First element is metadata, rest are jobs
  const jobs = data.slice(1) as RemoteokJob[];

  const query = jobTitle.toLowerCase();
  const filtered = query
    ? jobs.filter(
        (job) =>
          job.position?.toLowerCase().includes(query) ||
          job.company?.toLowerCase().includes(query) ||
          job.tags?.some((t) => t.toLowerCase().includes(query)),
      )
    : jobs;

  return filtered.map((job) => {
    const slug = job.slug ?? job.id;
    return {
      id: `remoteok:${slug}`,
      source: "remoteok",
      title: job.position,
      company: job.company,
      location: job.location || null,
      description: job.description || "",
      url: job.apply_url,
      source_url: `https://remoteok.com/remote-jobs/${slug}`,
      salary_min: job.salary_min,
      salary_max: job.salary_max,
      salary_currency: job.currency || "USD",
      job_type: "fulltime",
      tags: job.tags ?? [],
      published_at: job.date || null,
    };
  });
}
