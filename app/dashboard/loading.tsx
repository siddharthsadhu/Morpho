import { Navbar } from "@/components/layout/Navbar";

export default function Loading() {
  return (
    <>
      <Navbar isAuthenticated />
      <main id="main" className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-360 flex-col gap-4 px-4 pb-24 py-8 sm:px-6 lg:px-8 md:pb-8">
        {/* Stats bar skeleton */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="rounded-2xl border border-border bg-surface p-5 shadow-card">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 animate-pulse rounded-xl bg-surface-secondary" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-16 animate-pulse rounded bg-surface-secondary" />
                  <div className="h-5 w-10 animate-pulse rounded bg-surface-secondary" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Activity + chart row skeleton */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-card">
            <div className="space-y-4">
              <div className="h-5 w-32 animate-pulse rounded bg-surface-secondary" />
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-4 w-4 animate-pulse rounded-full bg-surface-secondary" />
                  <div className="flex-1 space-y-1.5">
                    <div className="h-3 w-3/4 animate-pulse rounded bg-surface-secondary" />
                    <div className="h-2.5 w-24 animate-pulse rounded bg-surface-secondary" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-card">
            <div className="space-y-4">
              <div className="h-5 w-40 animate-pulse rounded bg-surface-secondary" />
              <div className="h-48 w-full animate-pulse rounded-xl bg-surface-secondary" />
            </div>
          </div>
        </div>

        {/* Charts row skeleton */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {[1, 2].map((i) => (
            <div key={i} className="rounded-2xl border border-border bg-surface p-6 shadow-card">
              <div className="space-y-4">
                <div className="h-5 w-36 animate-pulse rounded bg-surface-secondary" />
                <div className="h-48 w-full animate-pulse rounded-xl bg-surface-secondary" />
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
