"use client";

import { motion } from "motion/react";
import { TrendingUp } from "lucide-react";

type Props = {
  totalJobs: number;
  avgMatchRate: number;
  companiesResearched: number;
  jobsThisWeek: number;
  totalApplications?: number;
  conversionRate?: number;
  interviewCount?: number;
  offerCount?: number;
};

type StatCard = {
  label: string;
  value: string;
  trendLabel: string;
};

export function StatsBar({
  totalJobs,
  avgMatchRate,
  companiesResearched,
  jobsThisWeek,
  totalApplications = 0,
  conversionRate = 0,
  interviewCount = 0,
  offerCount = 0,
}: Props) {
  const stats: StatCard[] = [
    { label: "Total Jobs Found", value: String(totalJobs), trendLabel: "vs last week" },
    { label: "Avg. Match Rate", value: `${avgMatchRate}%`, trendLabel: "vs last week" },
    { label: "Total Tracked", value: String(totalApplications), trendLabel: `${interviewCount} in interview` },
    { label: "Conv. Rate", value: `${conversionRate}%`, trendLabel: `${offerCount} offers` },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          whileHover={{ y: -4, scale: 1.02 }}
          transition={{ delay: index * 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-card"
        >
          <motion.div
            className="pointer-events-none absolute -inset-2 rounded-3xl opacity-0 group-hover:opacity-100"
            transition={{ duration: 0.3 }}
          >
            <div
              className="h-full w-full rounded-3xl blur-xl"
              style={{
                background: "radial-gradient(circle at 50% 0%, rgba(124,92,252,0.08) 0%, transparent 70%)",
              }}
            />
          </motion.div>

          <div className="relative">
            <p className="text-sm font-medium text-text-secondary">{stat.label}</p>
            <motion.p
              className="mt-2 text-3xl font-semibold leading-9 text-text-primary"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.2, type: "spring", stiffness: 200 }}
            >
              {stat.value}
            </motion.p>
            <div className="mt-2 flex items-center gap-2">
              <motion.div
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <TrendingUp className="h-3 w-3 text-success-darker" />
              </motion.div>
              <span className="text-xs text-text-muted">{stat.trendLabel}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}