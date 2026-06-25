"use client";

import { motion } from "motion/react";

export function CardSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="rounded-2xl border border-border bg-surface p-6 shadow-card"
    >
      <div className="space-y-3">
        <div className="h-4 w-3/4 animate-pulse rounded bg-border" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-border" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-border" />
      </div>
    </motion.div>
  );
}

export function StatsCardSkeleton() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-card">
      <div className="h-3 w-1/2 animate-pulse rounded bg-border" />
      <div className="mt-2 h-8 w-1/3 animate-pulse rounded bg-border" />
      <div className="mt-2 h-3 w-1/4 animate-pulse rounded bg-border" />
    </div>
  );
}

export function TableRowSkeleton() {
  return (
    <div className="flex items-center gap-4 border-b border-border px-6 py-4">
      <div className="h-10 w-10 animate-pulse rounded-lg bg-border" />
      <div className="flex-1 space-y-2">
        <div className="h-4 w-1/3 animate-pulse rounded bg-border" />
        <div className="h-3 w-1/4 animate-pulse rounded bg-border" />
      </div>
      <div className="h-4 w-16 animate-pulse rounded bg-border" />
      <div className="h-4 w-20 animate-pulse rounded bg-border" />
      <div className="h-4 w-24 animate-pulse rounded bg-border" />
    </div>
  );
}

export function ProfileFormSkeleton() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-card">
      <div className="space-y-6">
        {[80, 60, 90, 50, 70].map((width, i) => (
          <div key={i} className="space-y-2">
            <div className="h-3 w-1/5 animate-pulse rounded bg-border" />
            <div
              className="h-10 animate-pulse rounded-lg bg-border"
              style={{ width: `${width}%` }}
            />
          </div>
        ))}
        <div className="h-12 w-full animate-pulse rounded-lg bg-border" />
      </div>
    </div>
  );
}

export function ShimmerSkeleton() {
  return (
    <div className="relative overflow-hidden rounded-lg bg-surface">
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="h-4 w-full" />
    </div>
  );
}
