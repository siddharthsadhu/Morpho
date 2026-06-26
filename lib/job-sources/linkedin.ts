import type { NormalizedJob } from "./types";

/**
 * LinkedIn Guest Job Search (no auth required).
 *
 * Uses LinkedIn's public guest job search endpoint which returns HTML.
 * We parse the HTML to extract job listings. No API key or login needed.
 *
 * Endpoints:
 *   - Search:   GET /jobs-guest/jobs/api/seeMoreJobPostings/search?keywords={q}&location={l}&start=0
 *   - Details:  GET /jobs-guest/jobs/api/jobPosting/{jobId}
 *
 * Note: LinkedIn may rate-limit or change these endpoints. This is a best-effort parser.
 */
function extractJobIds(html: string): string[] {
  const ids = new Set<string>();
  // Match data-job-id attributes
  const idRegex = /data-job-id=["'](\d+)["']/g;
  let match: RegExpExecArray | null;
  while ((match = idRegex.exec(html)) !== null) {
    ids.add(match[1]);
  }
  return Array.from(ids).slice(0, 25); // max 25 jobs
}

function extractTextBetween(
  html: string,
  startMarker: string,
  endMarker: string,
): string {
  const start = html.indexOf(startMarker);
  if (start === -1) return "";
  const contentStart = start + startMarker.length;
  const end = html.indexOf(endMarker, contentStart);
  if (end === -1) return html.slice(contentStart).trim();
  return html.slice(contentStart, end).trim();
}

async function fetchJobDetails(
  jobId: string,
): Promise<{
  title: string;
  company: string;
  location: string;
  description: string;
} | null> {
  try {
    const response = await fetch(
      `https://www.linkedin.com/jobs-guest/jobs/api/jobPosting/${jobId}`,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
          Accept: "text/html,application/xhtml+xml",
        },
        signal: AbortSignal.timeout(10000),
      },
    );

    if (!response.ok) return null;

    const html = await response.text();

    // Extract title from the job posting page
    const titleMatch = html.match(
      /<h1[^>]*class=["'][^"']*top-card-layout__title[^"']*["'][^>]*>([\s\S]*?)<\/h1>/i,
    );
    const title = titleMatch
      ? titleMatch[1].replace(/<[^>]+>/g, "").trim()
      : "";

    // Extract company name
    const companyMatch = html.match(
      /<a[^>]*class=["'][^"']*topcard__org-name-link[^"']*["'][^>]*>([\s\S]*?)<\/a>/i,
    );
    const company = companyMatch
      ? companyMatch[1].replace(/<[^>]+>/g, "").trim()
      : "";

    // Extract location
    const locationMatch = html.match(
      /<span[^>]*class=["'][^"']*topcard__flavor--bullet[^"']*["'][^>]*>([\s\S]*?)<\/span>/i,
    );
    const location = locationMatch
      ? locationMatch[1].replace(/<[^>]+>/g, "").trim()
      : "";

    // Extract description from the show-more-less-html__markup div
    const descMatch = html.match(
      /<div[^>]*class=["'][^"']*show-more-less-html__markup[^"']*["'][^>]*>([\s\S]*?)<\/div>/i,
    );
    const description = descMatch
      ? descMatch[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
      : extractTextBetween(html, "jobDescription", "</script>");

    if (!title) return null;

    return { title, company, location, description };
  } catch {
    return null;
  }
}

export async function searchJobs(
  jobTitle: string,
  location: string,
): Promise<NormalizedJob[]> {
  try {
    const searchUrl = `https://www.linkedin.com/jobs-guest/jobs/api/seeMoreJobPostings/search?keywords=${encodeURIComponent(jobTitle)}&location=${encodeURIComponent(location || "remote")}&start=0`;

    const response = await fetch(searchUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml",
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.error(
        `[linkedin] Search API error: ${response.status} ${response.statusText}`,
      );
      return [];
    }

    const html = await response.text();
    const jobIds = extractJobIds(html);

    if (jobIds.length === 0) return [];

    // Fetch details for each job in parallel (limit to 10 to avoid rate limiting)
    const batch = jobIds.slice(0, 10);
    const details = await Promise.all(batch.map((id) => fetchJobDetails(id)));

    const results: NormalizedJob[] = [];
    for (let i = 0; i < batch.length; i++) {
      const detail = details[i];
      if (!detail) continue;

      results.push({
        id: `linkedin:${batch[i]}`,
        source: "linkedin",
        title: detail.title,
        company: detail.company,
        location: detail.location || null,
        description: detail.description || "",
        url: `https://www.linkedin.com/jobs/view/${batch[i]}/`,
        source_url: `https://www.linkedin.com/jobs/view/${batch[i]}/`,
        salary_min: null,
        salary_max: null,
        salary_currency: null,
        job_type: null,
        tags: [],
        published_at: null,
      });
    }

    return results;
  } catch (error) {
    console.error("[linkedin] Search failed:", error);
    return [];
  }
}
