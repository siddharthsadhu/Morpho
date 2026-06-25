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
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }
    const insforge = await createInsforgeServer();

    const { searchParams } = req.nextUrl;
    const search = searchParams.get("search")?.trim().toLowerCase() ?? "";
    const matchFilter = searchParams.get("matchFilter") ?? "all";
    const sortOption = searchParams.get("sortOption") ?? "score";
    
    const rawWorkMode = searchParams.get("workMode") ?? "any";
    const workModeFilter = rawWorkMode === "unknown" ? "any" : rawWorkMode;
    
    const rawLevel = searchParams.get("level") ?? "any";
    const levelFilter = rawLevel === "entry" ? "junior" : rawLevel;
    
    const rawJobType = searchParams.get("jobType") ?? "any";
    const jobTypeFilter = rawJobType === "full-time" ? "fulltime" : 
                          rawJobType === "part-time" ? "parttime" :
                          rawJobType === "contract" ? "contract" :
                          rawJobType === "internship" ? "internship" : "any";
    
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));

    let query = insforge.database
      .from("jobs")
      .select("*", { count: "exact" })
      .eq("user_id", user.id);

    if (matchFilter === "high") {
      query = query.gte("match_score", MATCH_THRESHOLD);
    } else if (matchFilter === "low") {
      query = query.lt("match_score", MATCH_THRESHOLD);
    }

    if (search) {
      query = query.or(
        `title.ilike.%${search}%,company.ilike.%${search}%`,
      );
    }

    const fetchLimit = PAGE_SIZE + 1;
    const from = (page - 1) * fetchLimit;
    const to = from + fetchLimit - 1;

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
        { success: false, error: "Failed to fetch jobs" },
        { status: 500 },
      );
    }

    const allJobs = (data as Job[] | null) ?? [];

    let filtered = allJobs;
    if (workModeFilter !== "any") {
      filtered = filtered.filter((job) => {
        const mode = extractWorkMode(job.location, job.title);
        return mode === workModeFilter;
      });
    }
    if (levelFilter !== "any") {
      filtered = filtered.filter((job) => {
        const lvl = extractLevel(job.title);
        return lvl === levelFilter;
      });
    }
    if (jobTypeFilter !== "any") {
      filtered = filtered.filter((job) => {
        return (job.job_type ?? "fulltime") === jobTypeFilter;
      });
    }

    const hasMore = filtered.length > PAGE_SIZE;
    const pagedJobs = hasMore ? filtered.slice(0, PAGE_SIZE) : filtered;

    const displayedCount = hasMore
      ? (count ?? 0)
      : filtered.length + (page - 1) * PAGE_SIZE;

    return NextResponse.json({
      success: true,
      data: {
        jobs: pagedJobs,
        totalCount: displayedCount,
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
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}