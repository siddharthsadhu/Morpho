import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { createInsforgeServer } from "@/lib/insforge-server";

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { jobId, text } = await req.json();
    if (!jobId) {
      return NextResponse.json({ success: false, error: "jobId is required" }, { status: 400 });
    }
    if (typeof text !== "string") {
      return NextResponse.json({ success: false, error: "text must be a string" }, { status: 400 });
    }

    const insforge = await createInsforgeServer();

    // Save to jobs table
    const { error: jobError } = await insforge.database
      .from("jobs")
      .update({ cover_letter: text })
      .eq("id", jobId)
      .eq("user_id", user.id);

    if (jobError) {
      console.error("[api/cover-letter/save] Failed to update job:", jobError);
      return NextResponse.json({ success: false, error: "Could not save cover letter. Please try again." }, { status: 500 });
    }

    // Also save to applications table if an application exists for this job
    const { data: existingApp } = await insforge.database
      .from("applications")
      .select("id")
      .eq("job_id", jobId)
      .eq("user_id", user.id)
      .maybeSingle<{ id: string }>();

    if (existingApp) {
      const { error: appError } = await insforge.database
        .from("applications")
        .update({ cover_letter: text })
        .eq("id", existingApp.id)
        .eq("user_id", user.id);

      if (appError) {
        console.warn("[api/cover-letter/save] Failed to update application:", appError);
        // Non-fatal — the job record is already updated
      }
    }

    return NextResponse.json({ success: true, data: { coverLetter: text } });
  } catch (error) {
    console.error("[api/cover-letter/save]", error);
    const message = error instanceof Error ? error.message : "Something went wrong saving your cover letter.";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
