import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { createInsforgeServer } from "@/lib/insforge-server";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const insforge = await createInsforgeServer();
    const { data, error } = await insforge.database
      .from("notifications")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(20);

    if (error) {
      console.error("[api/notifications] Failed to fetch:", error);
      return NextResponse.json({ success: false, error: "Failed to fetch notifications" }, { status: 500 });
    }

    const { count: unreadCount } = await insforge.database
      .from("notifications")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("is_read", false);

    return NextResponse.json({
      success: true,
      data: data ?? [],
      unreadCount: unreadCount ?? 0,
    });
  } catch (error) {
    console.error("[api/notifications]", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const insforge = await createInsforgeServer();

    if (body.markAllRead) {
      const { error } = await insforge.database
        .from("notifications")
        .update({ is_read: true })
        .eq("user_id", user.id)
        .eq("is_read", false);

      if (error) {
        return NextResponse.json({ success: false, error: "Failed to update notifications" }, { status: 500 });
      }
    } else if (body.id) {
      const { error } = await insforge.database
        .from("notifications")
        .update({ is_read: true })
        .eq("id", body.id)
        .eq("user_id", user.id);

      if (error) {
        return NextResponse.json({ success: false, error: "Failed to update notification" }, { status: 500 });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[api/notifications]", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
