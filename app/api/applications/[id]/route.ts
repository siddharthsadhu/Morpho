import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { createInsforgeServer } from "@/lib/insforge-server";
import { ApplicationUpdateSchema } from "@/lib/validation";
import type { Application } from "@/types";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Please sign in to update applications." },
        { status: 401 },
      );
    }

    const { id } = await params;
    const body = await req.json();
    const parsed = ApplicationUpdateSchema.safeParse(body);
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      const field = issue?.path?.[0] != null ? String(issue.path[0]) : "body";
      return NextResponse.json(
        { success: false, error: `Invalid ${field}: ${issue?.message}` },
        { status: 400 },
      );
    }

    const updates: Record<string, unknown> = {};
    if (parsed.data.status) updates.status = parsed.data.status;
    if (parsed.data.notes !== undefined) updates.notes = parsed.data.notes;
    if (parsed.data.cover_letter !== undefined) updates.cover_letter = parsed.data.cover_letter;

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { success: false, error: "No fields to update" },
        { status: 400 },
      );
    }

    const insforge = await createInsforgeServer();
    const { data, error } = await insforge.database
      .from("applications")
      .update(updates)
      .eq("id", id)
      .eq("user_id", user.id)
      .select()
      .single<Application>();

    if (error) {
      console.error("[api/applications/[id]] Failed to update:", error);
      return NextResponse.json(
        { success: false, error: "Could not update your application. Please try again." },
        { status: 500 },
      );
    }

    if (!data) {
      return NextResponse.json(
        { success: false, error: "Application not found. It may have been deleted already." },
        { status: 404 },
      );
    }

    // Log status change as an event
    if (body.status) {
      await insforge.database.from("application_events").insert([{
        application_id: id,
        event_type: "status_change",
        event_data: { new_status: body.status },
      }]);
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("[api/applications/[id]]", error);
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Please sign in to delete applications." },
        { status: 401 },
      );
    }

    const { id } = await params;
    const insforge = await createInsforgeServer();

    // Delete events first
    await insforge.database
      .from("application_events")
      .delete()
      .eq("application_id", id);

    const { error } = await insforge.database
      .from("applications")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) {
      console.error("[api/applications/[id]] Failed to delete:", error);
      return NextResponse.json(
        { success: false, error: "Could not delete the application. Please try again." },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[api/applications/[id]]", error);
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
