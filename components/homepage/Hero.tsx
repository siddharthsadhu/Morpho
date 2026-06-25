"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "motion/react";
import { Sparkles, Cpu, Zap } from "lucide-react";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
      <div
        ref={ref}
        className="glass-strong mx-auto max-w-[1440px]"
      >
        <div className="landing-hero-glow-split relative overflow-hidden rounded-[inherit] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          {/* Animated background orbs */}
          <motion.div
            className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full opacity-10 blur-3xl"
            style={{ background: "radial-gradient(circle, #7c5cfc 0%, transparent 70%)" }}
            animate={{
              x: [0, 30, 0],
              y: [0, -20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute -right-20 bottom-0 h-48 w-48 rounded-full opacity-8 blur-3xl"
            style={{ background: "radial-gradient(circle, #61a8ff 0%, transparent 70%)" }}
            animate={{
              x: [0, -20, 0],
              y: [0, 30, 0],
              scale: [1, 1.15, 1],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* ── Left: Text ─────────────────────────── */}
            <div className="flex flex-col justify-center">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="mb-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-accent/20 bg-accent-light/50 px-3.5 py-1 text-xs font-medium text-accent"
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                AI-Powered Job Search Assistant
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                className="text-[clamp(2rem,4.2vw,3.5rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-text-slate"
              >
                Job hunting is hard.
                <br />
                Your tools{" "}
                <span className="bg-gradient-to-r from-accent via-accent-dark to-info bg-clip-text text-transparent">
                  shouldn't be
                </span>
                .
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="mt-5 max-w-xl text-base leading-7 text-text-secondary sm:text-lg"
              >
                Find better job matches, tailor your resume for every role, and
                keep everything organized in one place — powered by AI that works
                as hard as you do.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                className="mt-8 flex flex-col gap-3 sm:flex-row"
              >
                <motion.div
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  <Link
                    href="/login"
                    className="landing-button-primary group relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center">
                      Get Started
                      <motion.span
                        className="ml-2 inline-block"
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      >
                        →
                      </motion.span>
                    </span>
                    <motion.span
                      className="absolute inset-0 bg-gradient-to-r from-accent-dark to-accent opacity-0 group-hover:opacity-100"
                      transition={{ duration: 0.3 }}
                    />
                  </Link>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  <Link href="/login" className="landing-button-secondary group">
                    <span className="relative z-10">Find Your First Match</span>
                    <motion.span
                      className="absolute inset-0 bg-surface-secondary opacity-0 group-hover:opacity-100"
                      transition={{ duration: 0.3 }}
                    />
                  </Link>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-10 flex items-center gap-3 text-xs text-text-muted"
              >
                <div className="flex -space-x-1.5">
                  {["#6366f1", "#10b981", "#f59e0b", "#ef4444"].map((color, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.5 + i * 0.08, type: "spring", stiffness: 300 }}
                      className="h-6 w-6 rounded-full border-2 border-surface"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <span>
                  Scans{" "}
                  <strong className="text-text-primary">8 job boards</strong>{" "}
                  simultaneously
                </span>
              </motion.div>
            </div>

            {/* ── Right: Decorative visual ──────── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
              animate={isInView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              className="relative flex items-center justify-center"
              style={{ perspective: 1000 }}
            >
              <div className="relative w-full max-w-[580px]">
                <motion.div
                  className="relative aspect-square w-full overflow-hidden rounded-3xl border border-border bg-surface-secondary/50"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  {/* Decorative grid pattern */}
                  <div className="absolute inset-0 opacity-[0.03]">
                    <div className="h-full w-full" style={{
                      backgroundImage: `linear-gradient(rgba(124,92,252,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(124,92,252,0.3) 1px, transparent 1px)`,
                      backgroundSize: '40px 40px'
                    }} />
                  </div>

                  {/* Floating icon cards */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="grid grid-cols-2 gap-4 p-8">
                      {[
                        { Icon: Sparkles, color: "#7c5cfc", delay: 0 },
                        { Icon: Cpu, color: "#61a8ff", delay: 0.3 },
                        { Icon: Zap, color: "#10b981", delay: 0.6 },
                        { Icon: Sparkles, color: "#f59e0b", delay: 0.9 },
                      ].map(({ Icon, color, delay }, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 20, scale: 0.8 }}
                          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                          transition={{ delay: 0.5 + delay, type: "spring", stiffness: 200 }}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className="flex h-24 w-24 items-center justify-center rounded-2xl border border-border bg-surface shadow-card sm:h-28 sm:w-28"
                        >
                          <Icon className="h-8 w-8 sm:h-10 sm:w-10" style={{ color }} />
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Animated gradient orb */}
                  <div className="pointer-events-none absolute -inset-12 -z-10">
                    <motion.div
                      className="absolute inset-0 rounded-full blur-3xl"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(124,92,252,0.12) 0%, transparent 70%)",
                      }}
                      animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.div
                      className="absolute right-0 top-1/3 h-64 w-64 blur-3xl"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(97,168,255,0.06) 0%, transparent 70%)",
                      }}
                      animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}