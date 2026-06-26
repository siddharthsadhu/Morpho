import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

import { getCurrentUser } from "@/lib/auth";
import { createInsforgeServer } from "@/lib/insforge-server";
import { searchAllSources } from "@/lib/job-sources";
import type { NormalizedJob } from "@/lib/job-sources";
import { trackPostHogEvent } from "@/lib/posthog-server";
import { MATCH_THRESHOLD, normalizeJobType } from "@/lib/utils";
import type { Job } from "@/types";

type RequestBody = {
  jobTitle: string;
  location: string;
};

type ScoredResult = {
  jobId: string;
  matchScore: number;
  matchReason: string;
  matchedSkills: string[];
  missingSkills: string[];
};

type ProfileScoreContext = {
  skills: string[] | null;
  industries: string[] | null;
  experience_level: string | null;
  job_titles_seeking: string[] | null;
};

/**
 * Fallback scoring when the AI is unavailable (rate limited, etc.).
 * Uses simple keyword matching against profile skills and search query.
 */
function fallbackScoreJobs(
  jobs: NormalizedJob[],
  profile: ProfileScoreContext,
  searchQuery: string,
): ScoredResult[] {
  const skills = (profile.skills ?? []).map((s) => s.toLowerCase());
  const desiredRoles = (profile.job_titles_seeking ?? []).map((r) => r.toLowerCase());
  const searchWords = searchQuery.toLowerCase().split(/\s+/);

  return jobs.map((job) => {
    const title = (job.title ?? "").toLowerCase();
    const description = (job.description ?? "").toLowerCase();
    const combined = `${title} ${description}`;

    // Count how many profile skills appear in the job
    const matchedSkills = skills.filter((s) => combined.includes(s));
    // Count how many search words appear in the job
    const matchedSearchWords = searchWords.filter((w) => title.includes(w) || description.includes(w));
    // Check if desired roles match the title
    const roleMatch = desiredRoles.some((role) => title.includes(role));

    // Calculate score: base 10 + 30% from search match + 60% from skill match
    const searchScore = (matchedSearchWords.length / Math.max(searchWords.length, 1)) * 30;
    const skillScore = (matchedSkills.length / Math.max(skills.length, 1)) * 60;
    const roleBonus = roleMatch ? 10 : 0;
    const matchScore = Math.min(100, Math.round(10 + searchScore + skillScore + roleBonus));

    // Generate match reason
    const parts: string[] = [];
    if (roleMatch) parts.push(`Matches your desired role`);
    if (matchedSkills.length > 0) parts.push(`Shares ${matchedSkills.length} of your skills`);
    if (matchedSearchWords.length > 0) parts.push(`Matches your search terms`);
    const matchReason = parts.length > 0
      ? `${parts.join(". ")}.`
      : `Limited overlap with your profile and search.`;

    return {
      jobId: job.id,
      matchScore,
      matchReason,
      matchedSkills: matchedSkills.slice(0, 10),
      missingSkills: skills
        .filter((s) => !combined.includes(s))
        .slice(0, 10),
    };
  });
}

async function scoreJobsBatch(
  jobs: NormalizedJob[],
  profile: ProfileScoreContext,
  searchQuery: string,
): Promise<ScoredResult[]> {
  const openai = new OpenAI({
    apiKey: process.env.GEMINI_API_KEY!,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
  });

  // Truncate jobs if there are too many (Gemini has rate limits)
  const batch = jobs.slice(0, 50);
  const overflow = jobs.slice(50);

  const jobList = batch
    .map(
      (j, i) =>
        `Job ${i + 1} (id: "${j.id}"):
Title: ${j.title}
Company: ${j.company}
Source: ${j.source}
Description: ${j.description.slice(0, 1000)}`,
    )
    .join("\n\n");

  const profileContext = JSON.stringify({
    skills: profile.skills,
    industries: profile.industries,
    experience_level: profile.experience_level,
    desired_roles: profile.job_titles_seeking,
  });

  // Retry loop with exponential backoff for rate limits
  let lastError: Error | null = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      if (attempt > 0) {
        const delay = Math.min(1000 * Math.pow(2, attempt), 8000);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }

      const response = await openai.chat.completions.create({
        model: "gemini-2.5-flash",
        response_format: { type: "json_object" },
        temperature: 0.3,
        max_tokens: 3000,
        messages: [
          {
            role: "system",
            content:
              "You are an expert job matcher. Score each job honestly based on how well it matches the candidate's profile AND the search query.\n\nGuidelines:\n- 85-100: Perfect match — job aligns perfectly with profile AND search query\n- 70-84: Strong match — most skills match AND job fits search intent\n- 50-69: Good match — some overlap, reasonable fit for search\n- 25-49: Weak match — little overlap but tangentially relevant\n- 0-24: Poor match — unrelated to profile or search\n\nScore each job on its own merit. Don't artificially spread scores out or cluster them — use the full 0-100 range naturally. A job that's a great fit should score 80+. A completely unrelated job should score below 20.\n\nReturn only valid JSON.",
          },
          {
            role: "user",
            content: `The user searched for: "${searchQuery}".

Return JSON with this exact shape:
{
  "results": [
    {
      "jobId": "string — the id field from the job",
      "matchScore": number (0-100 — use full range, don't cluster around 50),
      "matchReason": "string — one concise paragraph explaining the match",
      "matchedSkills": ["string"],
      "missingSkills": ["string"]
    }
  ]
}

Candidate profile:
${profileContext}

Jobs to score:
${jobList}`,
          },
        ],
      });

      const raw = response.choices[0].message.content;
      if (!raw) {
        throw new Error("Empty response from AI");
      }

      const parsed = JSON.parse(raw) as { results?: ScoredResult[] };
      const aiScores = batch.map((job, i) => {
        const scored =
          parsed.results?.find((r) => r.jobId === job.id) ??
          parsed.results?.[i];
        return (
          scored ?? {
            jobId: job.id,
            matchScore: 0,
            matchReason: "Score unavailable",
            matchedSkills: [],
            missingSkills: [],
          }
        );
      });

      // Score overflow jobs with fallback, merge with AI scores
      if (overflow.length > 0) {
        const overflowScores = fallbackScoreJobs(overflow, profile, searchQuery);
        return [...aiScores, ...overflowScores];
      }

      return aiScores;
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
      const isRateLimit =
        lastError.message.includes("429") ||
        lastError.message.includes("Too Many Requests") ||
        lastError.message.includes("rate_limit");
      if (!isRateLimit && attempt < 2) {
        // Non-rate-limit errors: still retry once, then fallback
        continue;
      }
      if (isRateLimit && attempt < 2) {
        console.warn(
          `[api/agent/find] AI rate limited (attempt ${attempt + 1}/3), retrying...`,
        );
        continue; // Will retry due to the for loop
      }
      // All retries exhausted — use fallback scoring for ALL jobs
      console.warn(
        "[api/agent/find] AI scoring failed after 3 retries, using fallback scoring",
      );
      return fallbackScoreJobs(jobs, profile, searchQuery);
    }
  }

  // Should not reach here, but just in case
  return fallbackScoreJobs(jobs, profile, searchQuery);
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const user = await getCurrentUser();
  if (!user) {      return NextResponse.json(
        { success: false, error: "Please sign in to search for jobs." },
        { status: 401 },
      );
  }

  if (!process.env.GEMINI_API_KEY) {      return NextResponse.json(
        { success: false, error: "AI matching is not configured yet. Please set up your GEMINI_API_KEY in the .env.local file." },
        { status: 500 },
      );
  }

  let body: RequestBody;
  try {
    body = (await req.json()) as RequestBody;
  } catch {      return NextResponse.json(
        { success: false, error: "Invalid request format. Please enter a job title and try again." },
        { status: 400 },
      );
  }

  const { jobTitle, location } = body;
  if (!jobTitle?.trim()) {      return NextResponse.json(
        { success: false, error: "Please enter a job title to search." },
        { status: 400 },
      );
  }

  const insforge = await createInsforgeServer();
  let runId: string | null = null;

  try {
    const { data: profile, error: profileError } = await insforge.database
      .from("profiles")
      .select("skills, industries, experience_level, job_titles_seeking")
      .eq("id", user.id)
      .maybeSingle<ProfileScoreContext>();

    if (profileError || !profile) {
      return NextResponse.json(
        { success: false, error: "Your profile was not found. Please complete your profile at /profile first." },
        { status: 404 },
      );
    }

    const { data: run, error: runError } = await insforge.database
      .from("agent_runs")
      .insert([
        {
          user_id: user.id,
          status: "running",
          job_title_searched: jobTitle.trim(),
          location_searched: location.trim() || null,
          jobs_found: 0,
          started_at: new Date().toISOString(),
        },
      ])
      .select("id")
      .single<{ id: string }>();

    if (runError || !run) {
      console.error("[api/agent/find] create agent_run", runError);
      return NextResponse.json(
        { success: false, error: "Failed to start job search. Try refreshing the page and searching again." },
        { status: 500 },
      );
    }

    runId = run.id;

    await trackPostHogEvent({
      event: "job_search_started",
      properties: {
        userId: user.id,
        jobTitle: jobTitle.trim(),
        location: location.trim(),
      },
    });

    // Search ALL 8 job sources in parallel
    const { jobs: foundJobs, sourceCounts, errors } = await searchAllSources(
      jobTitle.trim(),
      location.trim(),
    );

    if (errors.length > 0) {
      console.warn("[api/agent/find] Source errors:", errors.join(", "));
    }

    if (foundJobs.length === 0) {
      await insforge.database
        .from("agent_runs")
        .update({
          status: "completed",
          jobs_found: 0,
          completed_at: new Date().toISOString(),
        })
        .eq("id", runId)
        .eq("user_id", user.id);

      return NextResponse.json({
        success: true,
        data: {
          jobs: [],
          successMessage:
            `We searched 9 job boards but couldn't find any matching "${jobTitle.trim()}". Try a different job title or location — even small changes can make a big difference.`,
        },
      });
    }

    // Score jobs against profile + search query
    const scoredResults = await scoreJobsBatch(foundJobs, profile, jobTitle.trim());

    const jobRecords = foundJobs.map((job, i) => {
      const score = scoredResults[i] ?? {
        matchScore: 0,
        matchReason: "Score unavailable",
        matchedSkills: [],
        missingSkills: [],
      };

      // Format salary range
      let salary: string | null = null;
      if (job.salary_min != null || job.salary_max != null) {
        const min = job.salary_min != null ? Math.round(job.salary_min / 1000) : null;
        const max = job.salary_max != null ? Math.round(job.salary_max / 1000) : null;
        if (min !== null && max !== null) {
          salary = `$${min}k - $${max}k`;
        } else if (min !== null) {
          salary = `$${min}k`;
        } else if (max !== null) {
          salary = `$${max}k`;
        }
      }

      return {
        user_id: user.id,
        run_id: runId,
        source: "search" as const,
        source_url: job.source_url,
        external_apply_url: job.url,
        title: job.title,
        company: job.company,
        location: job.location,
        salary,
        job_type: normalizeJobType(job.job_type) ?? "fulltime",
        about_role: job.description,
        match_score: score.matchScore,
        match_reason: score.matchReason,
        matched_skills: score.matchedSkills,
        missing_skills: score.missingSkills,
        found_at: new Date().toISOString(),
      };
    });

    const { data: insertedJobs, error: insertError } = await insforge.database
      .from("jobs")
      .insert(jobRecords)
      .select();

    if (insertError) {
      console.error("[api/agent/find] insert jobs", insertError);
      const errDetail = typeof insertError === "object" && insertError !== null
        ? JSON.stringify(insertError)
        : String(insertError);
      throw new Error(`Failed to save jobs: ${errDetail}`);
    }

    const savedJobs = (insertedJobs as Job[]) ?? [];

    for (const job of savedJobs) {
      await trackPostHogEvent({
        event: "job_found",
        properties: {
          userId: user.id,
          source: "search",
          matchScore: job.match_score ?? 0,
        },
      });
    }

    await insforge.database
      .from("agent_runs")
      .update({
        status: "completed",
        jobs_found: savedJobs.length,
        completed_at: new Date().toISOString(),
      })
      .eq("id", runId)
      .eq("user_id", user.id);

    const highMatchCount = savedJobs.filter(
      (j) => (j.match_score ?? 0) >= MATCH_THRESHOLD,
    ).length;

    const sourceBreakdown = Object.entries(sourceCounts)
      .filter(([, count]) => count > 0)
      .map(([name, count]) => `${name} (${count})`)
      .join(", ");

    const hasProfileFields = profile.skills?.length || profile.job_titles_seeking?.length;
    const profileTip = !hasProfileFields
      ? " Add skills and desired job titles to your profile for better matches."
      : "";

    const profileLink = "/profile";
    const successMessage =
      highMatchCount > 0
        ? `Found ${savedJobs.length} jobs across 9 sources and saved ${highMatchCount} strong match${highMatchCount === 1 ? "" : "es"}.${profileTip}`
        : `Found ${savedJobs.length} job${savedJobs.length === 1 ? "" : "s"} across 9 sources. No high matches yet — try a broader search or add skills & desired job titles to your profile at ${profileLink} for more accurate AI matching.${profileTip}`;

    console.info(
      `[api/agent/find] Search complete: ${sourceBreakdown}`,
    );

    return NextResponse.json({
      success: true,
      data: { jobs: savedJobs, successMessage },
    });
  } catch (error) {
    console.error("[api/agent/find]", error);

    if (runId) {
      await insforge.database
        .from("agent_runs")
        .update({
          status: "failed",
          completed_at: new Date().toISOString(),
        })
        .eq("id", runId)
        .eq("user_id", user.id);
    }

    const message = error instanceof Error ? error.message : "Something unexpected went wrong while searching for jobs. Please try again in a moment.";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 },
    );
  }
}
