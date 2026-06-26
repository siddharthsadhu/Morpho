import { Navbar } from "@/components/layout/Navbar";

export default function Loading() {
  return (
    <>
      <Navbar isAuthenticated />
      <main id="main" className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1440px] flex-col gap-6 px-4 pb-24 py-8 sm:px-6 lg:px-8 md:pb-8">
        {/* Search bar skeleton — matches SearchControls layout (1 input + button) */}
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-card">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto]">
            <div className="flex flex-col gap-1.5">
              <div className="h-3 w-20 animate-pulse rounded bg-surface-secondary" />
              <div className="h-10 w-full animate-pulse rounded-lg bg-surface-secondary" />
            </div>
            <div className="flex items-end">
              <div className="h-10 w-28 animate-pulse rounded-lg bg-surface-secondary" />
            </div>
          </div>
        </div>

        {/* Filters skeleton */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:flex-wrap">
          <div className="h-10 w-64 animate-pulse rounded-lg bg-surface-secondary" />
          <div className="h-10 w-36 animate-pulse rounded-lg bg-surface-secondary" />
          <div className="h-10 w-36 animate-pulse rounded-lg bg-surface-secondary" />
          <div className="h-10 w-36 animate-pulse rounded-lg bg-surface-secondary" />
        </div>

        {/* Success message skeleton */}
        <div className="h-14 w-full animate-pulse rounded-lg bg-surface-secondary" />

        {/* Table skeleton */}
        <div className="rounded-2xl border border-border bg-surface shadow-[0px_1px_3px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]">
          <div className="border-b border-border px-6 py-3">
            <div className="flex gap-4">
              <div className="h-3 w-20 animate-pulse rounded bg-surface-secondary" />
              <div className="h-3 w-32 animate-pulse rounded bg-surface-secondary" />
              <div className="h-3 w-28 animate-pulse rounded bg-surface-secondary" />
              <div className="h-3 w-24 animate-pulse rounded bg-surface-secondary" />
              <div className="h-3 w-20 animate-pulse rounded bg-surface-secondary" />
              <div className="h-3 w-24 animate-pulse rounded bg-surface-secondary" />
            </div>
          </div>
          <div className="divide-y divide-border">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="px-6 py-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="h-8 w-8 animate-pulse rounded-lg bg-surface-secondary" />
                    <div className="h-4 w-32 animate-pulse rounded bg-surface-secondary" />
                  </div>
                  <div className="h-4 w-48 animate-pulse rounded bg-surface-secondary" />
                  <div className="h-4 w-24 animate-pulse rounded bg-surface-secondary" />
                  <div className="h-4 w-20 animate-pulse rounded bg-surface-secondary" />
                  <div className="h-4 w-20 animate-pulse rounded bg-surface-secondary" />
                  <div className="h-4 w-24 animate-pulse rounded bg-surface-secondary" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination skeleton */}
        <div className="flex items-center justify-center gap-2">
          <div className="h-9 w-20 animate-pulse rounded-lg bg-surface-secondary" />
          <div className="h-9 w-10 animate-pulse rounded-lg bg-surface-secondary" />
          <div className="h-9 w-10 animate-pulse rounded-lg bg-surface-secondary" />
          <div className="h-9 w-10 animate-pulse rounded-lg bg-surface-secondary" />
          <div className="h-9 w-20 animate-pulse rounded-lg bg-surface-secondary" />
        </div>
      </main>
    </>
  );
}