"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  FileText,
  Sparkles,
  Building2,
  Briefcase,
  ScrollText,
} from "lucide-react";

import { TabBar, TabPanel } from "@/components/ui/TabBar";
import { CompanyResearch } from "@/components/job-details/CompanyResearch";
import { CoverLetterSection } from "@/components/job-details/CoverLetterSection";
import { JobDescription } from "@/components/job-details/JobDescription";
import { MarkAsAppliedButton } from "@/components/job-details/MarkAsAppliedButton";
import { MatchScore } from "@/components/job-details/MatchScore";
import type { CompanyResearchDossier, Job } from "@/types";

type Props = {
  job: Job;
  company: string;
  applyUrl: string | null;
};

const TABS = [
  { id: "overview", label: "Overview", icon: Briefcase },
  { id: "description", label: "Description", icon: ScrollText },
  { id: "research", label: "Research", icon: Building2 },
  { id: "cover-letter", label: "Cover Letter", icon: FileText },
] as const;

export function JobDetailsClient({ job, company, applyUrl }: Props) {
  const [activeTab, setActiveTab] = useState("overview");

  const resolvedUrl = applyUrl ?? "/find-jobs";

  return (
    <div className="flex flex-col gap-6">
      {/* Sticky Header with Tabs */}
      <div className="sticky top-0 z-30 -mx-4 -mt-2 rounded-b-2xl bg-background/80 px-4 pb-3 pt-3 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-0 lg:px-0">
        <TabBar
          tabs={TABS.map((t) => ({ id: t.id, label: t.label, icon: t.icon }))}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </div>

      {/* Tab Content */}
      <TabPanel id="overview" activeTab={activeTab}>
        <div className="space-y-6">
          {/* Header card with title, company, match score */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-border bg-surface p-6 shadow-card"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl border border-border bg-surface-secondary">
                  <Building2 className="h-7 w-7 text-text-muted" />
                </div>
                <div className="min-w-0">
                  <h1 className="truncate text-2xl font-semibold leading-8 text-text-primary">
                    {job.title ?? "Untitled role"}
                  </h1>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium leading-5 text-text-secondary">
                      {company}
                    </p>
                    {job.location && (
                      <>
                        <span className="h-1 w-1 rounded-full bg-text-muted" />
                        <p className="text-sm text-text-muted">{job.location}</p>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${
                    (job.match_score ?? 0) >= 80
                      ? "bg-success-lightest text-success-foreground ring-1 ring-success/20"
                      : (job.match_score ?? 0) >= 60
                        ? "bg-info-lightest text-info-medium ring-1 ring-info/20"
                        : "bg-warning/10 text-warning-foreground ring-1 ring-warning/20"
                  }`}
                >
                  <Sparkles className="h-3 w-3" />
                  {job.match_score ?? "N/A"}% Match
                </span>
                <a
                  href={resolvedUrl}
                  target={applyUrl ? "_blank" : undefined}
                  rel={applyUrl ? "noreferrer" : undefined}
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-accent to-accent-dark px-5 py-2 text-sm font-medium text-accent-foreground shadow-[0_4px_14px_rgba(124,92,252,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(124,92,252,0.35)] active:translate-y-0 active:shadow-[0_2px_8px_rgba(124,92,252,0.2)]"
                >
                  Apply Now
                </a>
              </div>
            </div>
          </motion.div>

          {/* Info Cards */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Salary",
                value: job.salary ?? "—",
                icon: Briefcase,
                color: "text-success",
                bg: "bg-success-lightest",
              },
              {
                label: "Job Type",
                value: job.job_type
                  ? job.job_type.replace(/[_-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
                  : "—",
                icon: Briefcase,
                color: "text-accent",
                bg: "bg-accent-muted",
              },
              {
                label: "Source",
                value: job.source ?? "—",
                icon: Building2,
                color: "text-info-medium",
                bg: "bg-info-lightest",
              },
              {
                label: "Found",
                value: job.found_at
                  ? new Date(job.found_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })
                  : "—",
                icon: Briefcase,
                color: "text-text-secondary",
                bg: "bg-surface-secondary",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 shadow-card"
                >
                  <div
                    className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl ${item.bg}`}
                  >
                    <Icon className={`h-5 w-5 ${item.color}`} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold leading-5 text-text-primary">
                      {item.value}
                    </p>
                    <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-text-muted">
                      {item.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Match Score */}
          <MatchScore
            matchReason={job.match_reason}
            matchedSkills={job.matched_skills}
            missingSkills={job.missing_skills}
            matchScore={job.match_score}
          />
        </div>
      </TabPanel>

      <TabPanel id="description" activeTab={activeTab}>
        <JobDescription
          aboutRole={job.about_role}
          responsibilities={job.responsibilities}
          requirements={job.requirements}
          niceToHave={job.nice_to_have}
          benefits={job.benefits}
          sourceUrl={applyUrl}
        />
      </TabPanel>

      <TabPanel id="research" activeTab={activeTab}>
        <CompanyResearch
          company={company}
          jobId={job.id}
          research={job.company_research as CompanyResearchDossier | null}
        />
      </TabPanel>

      <TabPanel id="cover-letter" activeTab={activeTab}>
        <CoverLetterSection jobId={job.id} initialCoverLetter={job.cover_letter} />
        <div className="mt-4">
          <MarkAsAppliedButton jobId={job.id} applyUrl={applyUrl} company={company} />
        </div>
      </TabPanel>

      {/* Bottom persistent apply bar */}
      <div className="sticky bottom-0 z-30 -mx-4 mt-2 rounded-t-2xl border-t border-border bg-surface/80 px-4 pb-4 pt-3 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-0 lg:px-0">
        <div className="flex items-center justify-between">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-text-primary">
              {job.title ?? "Untitled role"}
            </p>
            <p className="text-xs text-text-muted">{company}</p>
          </div>              <div className="flex items-center gap-2">
            <a
              href={resolvedUrl}
              target={applyUrl ? "_blank" : undefined}
              rel={applyUrl ? "noreferrer" : undefined}
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-accent to-accent-dark px-5 py-2 text-sm font-medium text-accent-foreground shadow-[0_4px_14px_rgba(124,92,252,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(124,92,252,0.35)] active:translate-y-0 active:shadow-[0_2px_8px_rgba(124,92,252,0.2)]"
            >
              Apply Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
