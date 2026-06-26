export const dynamic = "force-dynamic";

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { PostHogIdentify } from "@/components/analytics/PostHogIdentify";
import { JobDetailsClient } from "@/components/job-details/JobDetailsClient";
import { Navbar } from "@/components/layout/Navbar";
import { requireUser } from "@/lib/auth";
import { createInsforgeServer } from "@/lib/insforge-server";
import type { Job } from "@/types";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function JobDetailsPage({ params }: Props) {
  const user = await requireUser();
  const { id } = await params;
  const insforge = await createInsforgeServer();

  const { data: job, error } = await insforge.database
    .from("jobs")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle<Job>();

  if (error) {
    console.error("[find-jobs/id]", error);
  }

  if (error || !job) {
    notFound();
  }

  const company = job.company ?? "this company";
  const applyUrl = job.external_apply_url ?? job.source_url;

  return (
    <>
      <PostHogIdentify userId={user.id} />
      <Navbar isAuthenticated />
      <main id="main" className="mx-auto min-h-[calc(100vh-4rem)] max-w-[820px] px-4 pb-24 py-8 sm:px-6 lg:px-0 md:pb-8">
        <Link
          href="/find-jobs"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Jobs
        </Link>
        <JobDetailsClient job={job} company={company} applyUrl={applyUrl} />
      </main>
    </>
  );
}
