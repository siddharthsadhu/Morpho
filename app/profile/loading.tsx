import { Navbar } from "@/components/layout/Navbar";

export default function Loading() {
  return (
    <>
      <Navbar isAuthenticated />
      <main id="main" className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1440px] flex-col gap-6 px-4 pb-24 py-8 sm:px-6 lg:px-8 md:pb-8">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-surface-secondary" />
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-card">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 animate-pulse rounded-full bg-surface-secondary" />
              <div className="flex-1 space-y-2">
                <div className="h-5 w-48 animate-pulse rounded bg-surface-secondary" />
                <div className="h-3 w-32 animate-pulse rounded bg-surface-secondary" />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="h-3 w-24 animate-pulse rounded bg-surface-secondary" />
                <div className="h-10 w-full animate-pulse rounded-lg bg-surface-secondary" />
              </div>
              <div className="space-y-2">
                <div className="h-3 w-24 animate-pulse rounded bg-surface-secondary" />
                <div className="h-10 w-full animate-pulse rounded-lg bg-surface-secondary" />
              </div>
              <div className="space-y-2">
                <div className="h-3 w-24 animate-pulse rounded bg-surface-secondary" />
                <div className="h-10 w-full animate-pulse rounded-lg bg-surface-secondary" />
              </div>
              <div className="space-y-2">
                <div className="h-3 w-24 animate-pulse rounded bg-surface-secondary" />
                <div className="h-10 w-full animate-pulse rounded-lg bg-surface-secondary" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-3 w-32 animate-pulse rounded bg-surface-secondary" />
              <div className="h-24 w-full animate-pulse rounded-lg bg-surface-secondary" />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}