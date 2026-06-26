import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { createInsforgeServer } from "@/lib/insforge-server";
import { ApplicationCreateSchema } from "@/lib/validation";
import type { Application } from "@/types";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Please sign in to view your applications." },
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
        { success: false, error: "Could not load your applications right now. Please try again." },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, data: data ?? [] });
  } catch (error) {
    console.error("[api/applications]", error);
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Please sign in to submit applications." },
        { status: 401 },
      );
    }

    const body = await req.json();
    const parsed = ApplicationCreateSchema.safeParse(body);
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      const field = issue?.path?.[0] != null ? String(issue.path[0]) : "body";
      return NextResponse.json(
        { success: false, error: `Invalid ${field}: ${issue?.message}` },
        { status: 400 },
      );
    }

    const { job_id } = parsed.data;
    const insforge = await createInsforgeServer();

    const { data: rows, error } = await insforge.database
      .from("applications")
      .insert([{
        user_id: user.id,
        job_id,
        status: "applied",
      }])
      .select();

    if (error) {
      const errStr = typeof error === "object"
        ? `${error?.constructor?.name || "Unknown"}: ${String(error?.message ?? "") || String(error?.code ?? "") || JSON.stringify(error)}`
        : String(error);
      console.error("[api/applications] Insert error:", errStr);

      if (errStr.includes("unique") || errStr.includes("duplicate")) {
        return NextResponse.json(
          { success: false, error: "You've already applied to this job!" },
          { status: 409 },
        );
      }

      return NextResponse.json(
        { success: false, error: "Could not save your application. Please try again." },
        { status: 500 },
      );
    }

    const app = Array.isArray(rows) && rows.length > 0
      ? (rows[0] as Application)
      : null;

    if (!app) {
      return NextResponse.json(
        { success: false, error: "Could not save your application. Please try again." },
        { status: 500 },
      );
    }

    // Look up company name for richer notification
    const { data: jobRow } = await insforge.database
      .from("jobs")
      .select("company")
      .eq("id", job_id)
      .eq("user_id", user.id)
      .maybeSingle<{ company: string | null }>();

    const companyName = jobRow?.company ?? "";

    // Fire-and-forget side effects — don't let failures spoil the response
    const companySuffix = companyName ? ` to ${companyName}` : "";

    void insforge.database
      .from("application_events")
      .insert([{ application_id: app.id, event_type: "applied", event_data: { new_status: "applied" } }])
      .then(({ error }) => { if (error) console.warn("[api/applications] Failed to create event:", error); });

    void insforge.database
      .from("notifications")
      .insert([{ user_id: user.id, type: "application_update", title: "Application Tracked", message: `Marked as applied${companySuffix}`, link: `/find-jobs/${job_id}` }])
      .then(({ error }) => { if (error) console.warn("[api/applications] Failed to create notification:", error); });

    return NextResponse.json({ success: true, data: app }, { status: 201 });
  } catch (error) {
    console.error("[api/applications]", error);
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
