import { Navbar } from "@/components/layout/Navbar";

export default function Loading() {
  return (
    <>
      <Navbar isAuthenticated />
      <main id="main" className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1440px] flex-col gap-6 px-4 pb-24 py-8 sm:px-6 lg:px-8 md:pb-8">
        <div className="flex items-center justify-between">
          <div className="h-8 w-40 animate-pulse rounded-lg bg-surface-secondary" />
          <div className="h-9 w-32 animate-pulse rounded-lg bg-surface-secondary" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="rounded-2xl border border-border bg-surface p-5 shadow-card">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 animate-pulse rounded-lg bg-surface-secondary" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-3/4 animate-pulse rounded bg-surface-secondary" />
                    <div className="h-3 w-1/2 animate-pulse rounded bg-surface-secondary" />
                  </div>
                </div>
                <div className="h-12 w-full animate-pulse rounded-xl bg-surface-secondary" />
                <div className="flex justify-between">
                  <div className="h-6 w-20 animate-pulse rounded-full bg-surface-secondary" />
                  <div className="h-6 w-24 animate-pulse rounded-full bg-surface-secondary" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}