import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { createInsforgeServer } from "@/lib/insforge-server";
import type { Application } from "@/types";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    const insforge = await createInsforgeServer();
    const { data, error } = await insforge.database
      .from("applications")
      .select(`
        *,
        job:jobs(title, company, location, match_score)
      `)
      .eq("user_id", user.id)
      .order("applied_at", { ascending: false });

    if (error) {
      console.error("[api/applications] Failed to fetch:", error);
      return NextResponse.json(
        { success: false, error: "Failed to fetch applications" },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, data: data ?? [] });
  } catch (error) {
    console.error("[api/applications]", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    const body = await req.json();
    const { job_id } = body;

    if (!job_id) {
      return NextResponse.json(
        { success: false, error: "job_id is required" },
        { status: 400 },
      );
    }

    const insforge = await createInsforgeServer();
    const { data, error } = await insforge.database
      .from("applications")
      .insert({
        user_id: user.id,
        job_id,
        status: "applied",
      })
      .select()
      .single<Application>();

    if (error) {
      if (error.message?.includes("unique_user_job")) {
        return NextResponse.json(
          { success: false, error: "Already applied to this job" },
          { status: 409 },
        );
      }
      console.error("[api/applications] Failed to create:", error);
      return NextResponse.json(
        { success: false, error: "Failed to create application" },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, data }, { status: 201 });
  } catch (error) {
    console.error("[api/applications]", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
