"use client";

import { motion } from "motion/react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type DayCount = { day: string; count: number };
type MatchBucket = { range: string; count: number };

const AXIS_STYLE = { fill: "#9CA3AF", fontSize: 12 };

function isEmpty(data: DayCount[]) {
  return data.every((d) => d.count === 0);
}

export function CompanyResearchChart({ data }: { data: DayCount[] }) {
  const empty = isEmpty(data);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-border bg-surface p-6 shadow-card"
    >
      <motion.h2
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-base font-semibold leading-6 text-text-primary"
      >
        Company Research Activity
      </motion.h2>
      <div className="mt-6 h-[220px]">
        {empty ? (
          <div className="flex h-full items-center justify-center">
            <p className="text-sm text-text-muted">No activity yet — run your first search</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="var(--color-border)" strokeDasharray="4 4" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={AXIS_STYLE} />
              <YAxis axisLine={false} tickLine={false} tick={AXIS_STYLE} tickCount={5} />
              <Tooltip
                cursor={{ fill: "var(--color-surface-secondary)" }}
                contentStyle={{ borderRadius: 8, border: "1px solid var(--color-border)", fontSize: 12 }}
              />
              <Bar dataKey="count" fill="var(--color-info)" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </motion.div>
  );
}

export function JobsOverTimeChart({ data }: { data: DayCount[] }) {
  const empty = isEmpty(data);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      className="rounded-2xl border border-border bg-surface p-6 shadow-card"
    >
      <motion.h2
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-base font-semibold leading-6 text-text-primary"
      >
        Jobs Found Over Time
      </motion.h2>
      <div className="mt-6 h-[220px]">
        {empty ? (
          <div className="flex h-full items-center justify-center">
            <p className="text-sm text-text-muted">No activity yet — run your first search</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="jobsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-accent)" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="var(--color-accent)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="var(--color-border)" strokeDasharray="4 4" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={AXIS_STYLE} />
              <YAxis axisLine={false} tickLine={false} tick={AXIS_STYLE} tickCount={5} />
              <Tooltip
                cursor={{ stroke: "var(--color-border)", strokeWidth: 1 }}
                contentStyle={{ borderRadius: 8, border: "1px solid var(--color-border)", fontSize: 12 }}
              />
              <Area type="monotone" dataKey="count" stroke="var(--color-accent)" strokeWidth={3} fill="url(#jobsGradient)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </motion.div>
  );
}

type AppFunnelBucket = { stage: string; count: number; fill: string };

export function ApplicationFunnelChart({ data }: { data: AppFunnelBucket[] }) {
  const empty = data.every((d) => d.count === 0);
  const maxCount = Math.max(...data.map((d) => d.count), 1);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-border bg-surface p-6 shadow-card"
    >
      <motion.h2
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-base font-semibold leading-6 text-text-primary"
      >
        Application Funnel
      </motion.h2>
      <div className="mt-6 space-y-3">
        {empty ? (
          <div className="flex h-[200px] items-center justify-center">
            <p className="text-sm text-text-muted">No applications yet — track your first application</p>
          </div>
        ) : (
          data.map((item, i) => (
            <motion.div
              key={item.stage}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="font-medium text-text-primary">{item.stage}</span>
                <span className="text-text-secondary">{item.count}</span>
              </div>
              <motion.div className="h-3 rounded-full overflow-hidden bg-surface-secondary">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(item.count / maxCount) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full rounded-full"
                  style={{ background: item.fill }}
                />
              </motion.div>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
}

export function MatchDistributionChart({ data }: { data: MatchBucket[] }) {
  const empty = data.every((d) => d.count === 0);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="rounded-2xl border border-border bg-surface p-6 shadow-card"
    >
      <motion.h2
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-base font-semibold leading-6 text-text-primary"
      >
        Match Score Distribution
      </motion.h2>
      <div className="mt-6 h-[220px]">
        {empty ? (
          <div className="flex h-full items-center justify-center">
            <p className="text-sm text-text-muted">No jobs scored yet — run a search first</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="var(--color-border)" strokeDasharray="4 4" />
              <XAxis dataKey="range" axisLine={false} tickLine={false} tick={AXIS_STYLE} />
              <YAxis axisLine={false} tickLine={false} tick={AXIS_STYLE} tickCount={5} />
              <Tooltip
                cursor={{ fill: "var(--color-surface-secondary)" }}
                contentStyle={{ borderRadius: 8, border: "1px solid var(--color-border)", fontSize: 12 }}
              />
              <Bar dataKey="count" fill="var(--color-success)" radius={[4, 4, 0, 0]} maxBarSize={60} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </motion.div>
  );
}