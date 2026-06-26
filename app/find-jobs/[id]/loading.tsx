import { Navbar } from "@/components/layout/Navbar";

export default function Loading() {
  return (
    <>
      <Navbar isAuthenticated />
      <main id="main" className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-[820px] flex-col gap-6 px-4 pb-24 py-8 sm:px-6 lg:px-0 md:pb-8">
        {/* Header skeleton */}
        <div className="flex items-center justify-between">
          <div className="h-8 w-32 animate-pulse rounded-lg bg-surface-secondary" />
          <div className="flex gap-2">
            <div className="h-9 w-28 animate-pulse rounded-lg bg-surface-secondary" />
            <div className="h-9 w-28 animate-pulse rounded-lg bg-surface-secondary" />
          </div>
        </div>

        {/* Job info skeleton */}
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-card">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 animate-pulse rounded-lg bg-surface-secondary" />
              <div className="flex-1 space-y-2">
                <div className="h-5 w-3/4 animate-pulse rounded bg-surface-secondary" />
                <div className="h-4 w-1/2 animate-pulse rounded bg-surface-secondary" />
              </div>
            </div>
            <div className="h-px w-full bg-border" />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="space-y-2">
                <div className="h-3 w-16 animate-pulse rounded bg-surface-secondary" />
                <div className="h-4 w-24 animate-pulse rounded bg-surface-secondary" />
              </div>
              <div className="space-y-2">
                <div className="h-3 w-16 animate-pulse rounded bg-surface-secondary" />
                <div className="h-4 w-20 animate-pulse rounded bg-surface-secondary" />
              </div>
              <div className="space-y-2">
                <div className="h-3 w-16 animate-pulse rounded bg-surface-secondary" />
                <div className="h-4 w-24 animate-pulse rounded bg-surface-secondary" />
              </div>
              <div className="space-y-2">
                <div className="h-3 w-16 animate-pulse rounded bg-surface-secondary" />
                <div className="h-4 w-16 animate-pulse rounded bg-surface-secondary" />
              </div>
            </div>
          </div>
        </div>

        {/* Match score skeleton */}
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-card">
          <div className="space-y-4">
            <div className="h-5 w-40 animate-pulse rounded bg-surface-secondary" />
            <div className="space-y-3">
              <div className="h-16 w-full animate-pulse rounded-xl bg-surface-secondary" />
              <div className="h-16 w-full animate-pulse rounded-xl bg-surface-secondary" />
              <div className="h-16 w-full animate-pulse rounded-xl bg-surface-secondary" />
              <div className="h-16 w-full animate-pulse rounded-xl bg-surface-secondary" />
            </div>
          </div>
        </div>

        {/* Description skeleton */}
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-card">
          <div className="space-y-3">
            <div className="h-5 w-48 animate-pulse rounded bg-surface-secondary" />
            <div className="space-y-2">
              <div className="h-4 w-full animate-pulse rounded bg-surface-secondary" />
              <div className="h-4 w-full animate-pulse rounded bg-surface-secondary" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-surface-secondary" />
              <div className="h-4 w-full animate-pulse rounded bg-surface-secondary" />
              <div className="h-4 w-4/6 animate-pulse rounded bg-surface-secondary" />
            </div>
          </div>
        </div>

        {/* Company research skeleton */}
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-card">
          <div className="space-y-3">
            <div className="h-5 w-44 animate-pulse rounded bg-surface-secondary" />
            <div className="h-24 w-full animate-pulse rounded-xl bg-surface-secondary" />
          </div>
        </div>
      </main>
    </>
  );
}