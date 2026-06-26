"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

export function SuccessStory() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="px-4 sm:px-6 lg:px-8">
      <div
        ref={ref}
        className="landing-panel relative mx-auto max-w-[1440px] overflow-hidden px-6 py-12 text-center sm:px-8 sm:py-16 lg:px-14 lg:py-20"
      >
        <motion.div
          className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full opacity-10 blur-3xl"
          style={{ background: "radial-gradient(circle, #7c5cfc 0%, transparent 70%)" }}
          animate={{ x: [0, 20, 0], y: [0, -15, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full opacity-8 blur-3xl"
          style={{ background: "radial-gradient(circle, #61a8ff 0%, transparent 70%)" }}
          animate={{ x: [0, -15, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2"
          >
            <motion.span
              className="text-2xl text-accent"
              animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              &ldquo;
            </motion.span>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">
              Success Stories
            </p>
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="mx-auto mt-6 max-w-4xl text-[clamp(1rem,2vw,1.4rem)] font-medium leading-[1.4] tracking-[-0.02em] text-text-slate"
          >
            &ldquo;I used to spend my evenings copy-pasting resumes. Now I open my dashboard to see interviews waiting. It feels like cheating. Had 3 offers on the table simultaneously.&rdquo;
          </motion.blockquote>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            className="mt-8 flex items-center justify-center gap-3"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="text-center"
            >
              <p className="text-sm font-semibold text-text-primary">Illustrative example</p>
              <p className="text-xs text-text-secondary">Individual results may vary</p>
            </motion.div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center justify-center gap-8 sm:gap-12"
          >
            {[
              { value: "80%", label: "Faster Applications" },
              { value: "3x", label: "More Interviews" },
              { value: "8+", label: "Job Boards Scanned" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + i * 0.1, duration: 0.4 }}
                whileHover={{ y: -2 }}
                className="flex flex-col items-center"
              >
                <motion.span
                  className="text-xl font-bold text-accent sm:text-2xl"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }}
                >
                  {stat.value}
                </motion.span>
                <span className="mt-0.5 text-xs text-text-muted">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}