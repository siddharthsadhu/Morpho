import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { createInsforgeServer } from "@/lib/insforge-server";
import type { ApplicationEvent } from "@/types";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Please sign in to view application events." },
        { status: 401 },
      );
    }

    const { id } = await params;
    const insforge = await createInsforgeServer();

    const { data, error } = await insforge.database
      .from("application_events")
      .select("*")
      .eq("application_id", id)
      .order("created_at", { ascending: true });

    if (error) {
      console.error("[api/applications/[id]/events] Failed to fetch:", error);
      return NextResponse.json(
        { success: false, error: "Could not load timeline events." },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, data: data ?? [] });
  } catch (error) {
    console.error("[api/applications/[id]/events]", error);
    return NextResponse.json(
      { success: false, error: "Something went wrong." },
      { status: 500 },
    );
  }
}
