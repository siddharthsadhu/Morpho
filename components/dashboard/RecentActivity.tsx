"use client";

import { motion } from "motion/react";

type ActivityType = "job_found" | "researched";

type ActivityItem = {
  id: string;
  text: string;
  time: string;
  type: ActivityType;
};

type Props = {
  items: ActivityItem[];
};

function ActivityDot({ type }: { type: ActivityType }) {
  if (type === "job_found") {
    return (
      <motion.span
        className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full"
        style={{ background: "var(--color-success-light)" }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span
          className="h-2 w-2 rounded-full"
          style={{ background: "var(--color-success-alt)" }}
        />
      </motion.span>
    );
  }
  return (
    <motion.span
      className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full"
      style={{ background: "var(--color-info-light)" }}
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
    >
      <span
        className="h-2 w-2 rounded-full"
        style={{ background: "var(--color-info)" }}
      />
    </motion.span>
  );
}

export function RecentActivity({ items }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-border bg-surface p-6 shadow-card"
    >
      <motion.h2
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-base font-semibold leading-6 text-text-primary"
      >
        Recent Activity
      </motion.h2>
      {items.length === 0 ? (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-5 text-sm text-text-muted"
        >
          No activity yet. Start by finding jobs on the Find Jobs page.
        </motion.p>
      ) : (
        <ul className="mt-5 space-y-5">
          {items.map((item, index) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-3"
            >
              <ActivityDot type={item.type} />
              <motion.div
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <p className="text-sm font-medium leading-5 text-text-primary">
                  {item.text}
                </p>
                <p className="mt-0.5 text-xs text-text-muted">{item.time}</p>
              </motion.div>
            </motion.li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}