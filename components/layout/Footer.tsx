"use client";

import Link from "next/link";
import { motion } from "motion/react";

import { Logo } from "@/components/layout/Logo";

const footerLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/find-jobs", label: "Find Jobs" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

const jobSources = [
  "Arbeitnow", "RemoteOK", "Jobicy", "Himalayas",
  "Remotive", "LinkedIn", "AI Dev Jobs", "JobDataLake", "Adzuna",
];

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="border-x border-b border-border bg-surface"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-8 sm:px-8 lg:px-10">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex w-fit">
              <Logo />
            </motion.div>
            <p className="max-w-xs text-xs leading-5 text-text-muted">
              AI-powered job search assistant that finds roles, scores them against your profile, and helps you apply faster.
            </p>
          </div>

          {/* Job sources */}
          <div>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-secondary">
              Job Boards
            </h4>
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              {jobSources.map((source) => (
                <span
                  key={source}
                  className="text-xs text-text-muted transition-colors hover:text-text-primary"
                >
                  {source}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-col items-start gap-2 md:items-end">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
              Links
            </h4>
            <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-text-secondary md:justify-end">
              {footerLinks.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                >
                  <Link
                    href={item.href}
                    className="relative transition-colors hover:text-text-primary"
                  >
                    {item.label}
                    <motion.span
                      className="absolute -bottom-0.5 left-0 h-px w-full bg-accent"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </Link>
                </motion.div>
              ))}
            </nav>
          </div>
        </div>
      </div>
      <div className="border-t border-border px-6 py-3 text-center text-xs text-text-muted md:text-left lg:px-10">
        <p>&copy; {new Date().getFullYear()} Morpho. All rights reserved. | Scanning {jobSources.length}+ job boards daily</p>
      </div>
    </motion.footer>
  );
}