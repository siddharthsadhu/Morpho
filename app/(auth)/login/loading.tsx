import { Navbar } from "@/components/layout/Navbar";

export default function Loading() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-md space-y-6">
          {/* Logo skeleton */}
          <div className="mx-auto h-10 w-10 animate-pulse rounded-xl bg-surface-secondary" />

          {/* Card skeleton */}
          <div className="rounded-2xl border border-border bg-surface p-8 shadow-card">
            <div className="space-y-6">
              <div className="mx-auto h-6 w-32 animate-pulse rounded bg-surface-secondary" />
              <div className="space-y-3">
                <div className="h-10 w-full animate-pulse rounded-lg bg-surface-secondary" />
                <div className="h-10 w-full animate-pulse rounded-lg bg-surface-secondary" />
              </div>
              <div className="h-10 w-full animate-pulse rounded-lg bg-surface-secondary" />
              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-border" />
                <div className="h-3 w-16 animate-pulse rounded bg-surface-secondary" />
                <div className="h-px flex-1 bg-border" />
              </div>
              <div className="flex justify-center gap-4">
                <div className="h-10 w-10 animate-pulse rounded-full bg-surface-secondary" />
                <div className="h-10 w-10 animate-pulse rounded-full bg-surface-secondary" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
