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
        className="landing-panel relative mx-auto max-w-[1440px] overflow-hidden px-6 py-16 text-center sm:px-10 sm:py-20 lg:px-16 lg:py-24"
      >
        <motion.div
          className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full opacity-10 blur-3xl"
          style={{ background: "radial-gradient(circle, #7c5cfc 0%, transparent 70%)" }}
          animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full opacity-8 blur-3xl"
          style={{ background: "radial-gradient(circle, #61a8ff 0%, transparent 70%)" }}
          animate={{ x: [0, -15, 0], y: [0, 20, 0] }}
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
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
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
            className="mx-auto mt-8 max-w-4xl text-[clamp(1.25rem,2.5vw,1.8rem)] font-medium leading-[1.35] tracking-[-0.02em] text-text-slate"
          >
            &ldquo;I used to spend my evenings copy-pasting resumes. Now I open my dashboard to see interviews waiting. It feels like cheating. Had 3 offers on the table simultaneously.&rdquo;
          </motion.blockquote>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            className="mt-9 flex items-center justify-center gap-3"
          >
            <motion.div whileHover={{ scale: 1.05 }} className="text-center">
              <p className="text-sm font-semibold text-text-primary">Illustrative example</p>
              <p className="text-sm text-text-secondary">Individual results may vary</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}