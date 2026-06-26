"use client";

import Link from "next/link";
import { useRef, useEffect } from "react";
import { motion, useInView } from "motion/react";
import { useState } from "react";
import dynamic from "next/dynamic";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => null,
});

const jobSources = [
  { name: "Arbeitnow", color: "#6366f1", icon: "A" },
  { name: "RemoteOK", color: "#00C2FF", icon: "R" },
  { name: "Jobicy", color: "#10b981", icon: "J" },
  { name: "Himalayas", color: "#f59e0b", icon: "H" },
  { name: "Remotive", color: "#8b5cf6", icon: "Re" },
  { name: "LinkedIn", color: "#0A66C2", icon: "Li" },
  { name: "AI Dev Jobs", color: "#ef4444", icon: "AI" },
  { name: "JobDataLake", color: "#06b6d4", icon: "JD" },
  { name: "Adzuna", color: "#DE524A", icon: "Ad" },
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [splineError, setSplineError] = useState(false);
  const [splineLoaded, setSplineLoaded] = useState(false);
  const [activeSource, setActiveSource] = useState<number | null>(null);

  // Timeout: if Spline takes too long to load, fall back to job sources display
  useEffect(() => {
    if (splineLoaded || splineError) return;
    const timer = setTimeout(() => setSplineError(true), 8000);
    return () => clearTimeout(timer);
  }, [splineLoaded, splineError]);

  return (
    <section className="px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8">
      <div ref={ref} className="glass-strong mx-auto max-w-[1440px]">
        <div className="landing-hero-glow-split relative overflow-hidden rounded-[inherit] px-6 py-12 sm:px-8 sm:py-16 lg:px-14 lg:py-20">
          {/* Animated background orbs */}
          <motion.div
            className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full opacity-10 blur-3xl"
            style={{ background: "radial-gradient(circle, #7c5cfc 0%, transparent 70%)" }}
            animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute -right-20 bottom-0 h-48 w-48 rounded-full opacity-8 blur-3xl"
            style={{ background: "radial-gradient(circle, #61a8ff 0%, transparent 70%)" }}
            animate={{ x: [0, -20, 0], y: [0, 30, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            {/* ── Left: Text ─────────────────────────── */}
            <div className="flex flex-col justify-center">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-accent/20 bg-accent-light/50 px-3 py-0.5 text-xs font-medium text-accent"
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
                className="text-[clamp(1.8rem,3.8vw,3rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-text-slate"
              >
                Job hunting is hard.
                <br />
                Your tools{" "}
                <motion.span
                  className="inline-block bg-gradient-to-r from-accent via-accent-dark to-info bg-clip-text text-transparent"
                  animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  style={{ backgroundSize: "200% auto" }}
                >
                  shouldn&apos;t be
                </motion.span>
                .
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="mt-3 max-w-xl text-sm leading-6 text-text-secondary sm:text-base"
              >
                Find better job matches, tailor your resume for every role, and
                keep everything organized in one place — powered by AI that works
                as hard as you do.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                className="mt-6 flex flex-col gap-2 sm:flex-row"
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
                    <span className="relative z-10 flex items-center text-sm">
                      Get Started
                      <motion.span
                        className="ml-2 inline-block"
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      >→</motion.span>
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
                    <span className="relative z-10 text-sm">Find Your First Match</span>
                    <motion.span
                      className="absolute inset-0 bg-surface-secondary opacity-0 group-hover:opacity-100"
                      transition={{ duration: 0.3 }}
                    />
                  </Link>
                </motion.div>
              </motion.div>

              {/* Job Sources */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-6"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-text-muted">
                  <motion.span
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="relative flex h-1.5 w-1.5"
                  >
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                  </motion.span>
                  <span className="font-medium text-text-primary">Agent scanning</span>
                  {jobSources.slice(0, 5).map((source, i) => (
                    <motion.span
                      key={source.name}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.6 + i * 0.08, type: "spring", stiffness: 300 }}
                      onMouseEnter={() => setActiveSource(i)}
                      onMouseLeave={() => setActiveSource(null)}
                      className="relative cursor-default rounded-full border border-border/50 bg-surface-secondary/50 px-2 py-0.5 text-[10px] font-medium text-text-secondary transition-colors hover:border-accent/30 hover:text-accent"
                    >
                      {source.name}
                      {activeSource === i && (
                        <span className="absolute inset-0 rounded-full bg-accent/5" />
                      )}
                    </motion.span>
                  ))}
                  <span className="text-text-muted">+3 more</span>
                </div>
              </motion.div>
            </div>

            {/* ── Right: Spline 3D Model / Job Sources Fallback ──────── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              className="relative flex items-center justify-center"
            >
              <div className="relative flex w-full max-w-[520px] items-center justify-center">
                <motion.div
                  className="relative h-[420px] w-full overflow-hidden sm:h-[480px] lg:h-[520px]"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  {!splineError ? (
                    <Spline
                      scene="https://prod.spline.design/dwwNePqaVwHUmjV3/scene.splinecode"
                      className="h-full w-full"
                      onError={() => setSplineError(true)}
                      onLoad={() => setSplineLoaded(true)}
                    />
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-2xl border border-border/50 bg-surface-secondary/30 p-6"
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        className="flex items-center gap-2"
                      >
                        <div className="flex -space-x-1">
                          {jobSources.slice(0, 4).map((s) => (
                            <div
                              key={s.name}
                              className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold text-white ring-2 ring-surface"
                              style={{ backgroundColor: s.color, zIndex: 4 - jobSources.indexOf(s) }}
                            >
                              {s.icon}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                      <p className="text-xs font-medium text-text-secondary">AI Agent Searching</p>
                      <div className="flex gap-1">
                        {[0, 1, 2].map((i) => (
                          <motion.div
                            key={i}
                            className="h-1.5 w-1.5 rounded-full bg-accent"
                            animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.3, 1] }}
                            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                          />
                        ))}
                      </div>
                      <div className="mt-1 flex flex-wrap justify-center gap-1.5">
                        {jobSources.map((source) => (
                          <span
                            key={source.name}
                            className="rounded-full bg-surface-secondary/70 px-2 py-0.5 text-[10px] text-text-muted"
                          >
                            {source.name}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                  {!splineLoaded && !splineError && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        className="h-8 w-8 rounded-full border-2 border-accent/30 border-t-accent"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                    </div>
                  )}
                  {/* Cover the "Built with Spline" watermark at the bottom */}
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-background pointer-events-none" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}