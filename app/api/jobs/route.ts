import { NextRequest, NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/auth";
import { createInsforgeServer } from "@/lib/insforge-server";
import { extractWorkMode, extractLevel } from "@/lib/job-classifiers";
import { MATCH_THRESHOLD } from "@/lib/utils";
import type { Job } from "@/types";

const PAGE_SIZE = 20;

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Please sign in to view your jobs." },
        { status: 401 },
      );
    }
    const insforge = await createInsforgeServer();

    const { searchParams } = req.nextUrl;
    const search = (searchParams.get("search")?.trim() ?? "").toLowerCase();
    const matchFilter = searchParams.get("matchFilter") ?? "all";
    const sortOption = searchParams.get("sortOption") ?? "score";

    const rawWorkMode = searchParams.get("workMode") ?? "any";
    const workModeFilter = rawWorkMode === "unknown" ? "any" : rawWorkMode;

    const rawLevel = searchParams.get("level") ?? "any";
    const levelFilter = rawLevel === "entry" ? "junior" : rawLevel;

    const rawJobType = searchParams.get("jobType") ?? "any";
    const VALID_JOB_TYPES = new Set(["fulltime", "parttime", "contract", "internship"]);
    const jobTypeFilter = VALID_JOB_TYPES.has(rawJobType) ? rawJobType : "any";

    const notApplied = searchParams.get("not_applied") === "true";
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));

    // Build query with all filters pushed to the database
    let query = insforge.database
      .from("jobs")
      .select("*", { count: "exact" })
      .eq("user_id", user.id);

    // Exclude already-applied jobs (used by the Applications page Add modal)
    if (notApplied) {
      const { data: appliedJobs } = await insforge.database
        .from("applications")
        .select("job_id")
        .eq("user_id", user.id);

      const appliedIds = (appliedJobs ?? [])
        .map((a: { job_id: string | null }) => a.job_id)
        .filter(Boolean) as string[];

      if (appliedIds.length > 0) {
        query = query.not("id", "in", `(${appliedIds.join(",")})`);
      }
    }

    // Match score filter (High / Low)
    if (matchFilter === "high") {
      query = query.gte("match_score", MATCH_THRESHOLD);
    } else if (matchFilter === "low") {
      query = query.lt("match_score", MATCH_THRESHOLD);
    }

    // Text search filter (on title and company)
    if (search) {
      query = query.or(
        `title.ilike.%${search}%,company.ilike.%${search}%`,
      );
    }

    // Job type filter — DB column already exists
    if (jobTypeFilter !== "any") {
      query = query.eq("job_type", jobTypeFilter);
    }

    // Pagination: fetch PAGE_SIZE + 1 to detect if there are more results
    const fetchLimit = PAGE_SIZE + 1;
    const from = (page - 1) * fetchLimit;
    const to = from + PAGE_SIZE;

    // Sort order
    if (sortOption === "score") {
      query = query.order("match_score", { ascending: false, nullsFirst: false });
    } else if (sortOption === "newest") {
      query = query.order("found_at", { ascending: false });
    } else if (sortOption === "oldest") {
      query = query.order("found_at", { ascending: true });
    }

    query = query.range(from, to);

    const { data, error, count } = await query;

    if (error) {
      console.error("[api/jobs]", error);
      return NextResponse.json(
        { success: false, error: "Could not load your jobs right now. Please try again." },
        { status: 500 },
      );
    }

    const allJobs = (data as Job[] | null) ?? [];

    // Deduplicate by title + company (case-insensitive)
    const seen = new Set<string>();
    const deduped: Job[] = [];
    for (const job of allJobs) {
      const key = `${(job.title ?? "").toLowerCase()}|${(job.company ?? "").toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      deduped.push(job);
    }

    // Filter work mode in-memory (column can't be used in DB due to PostgREST schema cache)
    let filtered = deduped;
    if (workModeFilter !== "any") {
      filtered = filtered.filter((job) => {
        const mode = extractWorkMode(job.location, job.title, job.about_role);
        return mode === workModeFilter;
      });
    }

    // Filter level in-memory
    if (levelFilter !== "any") {
      filtered = filtered.filter((job) => {
        const lev = extractLevel(job.title);
        return lev === levelFilter;
      });
    }

    // Use the DB count for accurate total
    const totalCount = count ?? filtered.length;
    // hasMore uses totalCount (authoritative from DB) rather than filtered batch size
    const hasMore = totalCount > page * PAGE_SIZE;
    const pagedJobs = hasMore ? filtered.slice(0, PAGE_SIZE) : filtered;

    return NextResponse.json({
      success: true,
      data: {
        jobs: pagedJobs,
        totalCount,
        page,
        pageSize: PAGE_SIZE,
      },
    }, {
      headers: {
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    console.error("[api/jobs]", error);
    return NextResponse.json(
      { success: false, error: "Something went wrong while loading jobs. Please refresh and try again." },
      { status: 500 },
    );
  }
}
