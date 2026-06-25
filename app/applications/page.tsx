import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { createInsforgeServer } from "@/lib/insforge-server";
import { Navbar } from "@/components/layout/Navbar";
import { PostHogIdentify } from "@/components/analytics/PostHogIdentify";
import { ApplicationsClient } from "./ApplicationsClient";

export const dynamic = "force-dynamic";

export default async function ApplicationsPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const insforge = await createInsforgeServer();

  const { data: applications, error } = await insforge.database
    .from("applications")
    .select(
      `*,
      job:jobs(title, company, location, match_score)`,
    )
    .eq("user_id", user.id)
    .order("applied_at", { ascending: false });

  if (error) {
    console.error("[applications/page] Failed to load applications:", error);
  }

  return (
    <>
      <PostHogIdentify userId={user.id} />
      <Navbar isAuthenticated />
      <main id="main" className="mx-auto min-h-[calc(100vh-4rem)] max-w-[1440px] px-4 pb-24 py-8 sm:px-6 lg:px-8 md:pb-8">
        <div className="mb-8">
          <h1 className="text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-[-0.035em] text-text-slate">
            Applications
          </h1>
          <p className="mt-2 text-sm text-text-secondary">
            Track and manage all your job applications in one place.
          </p>
        </div>

        <Suspense fallback={<div className="text-sm text-text-muted">Loading applications...</div>}>
          <ApplicationsClient initialApplications={applications ?? []} />
        </Suspense>
      </main>
    </>
  );
}
