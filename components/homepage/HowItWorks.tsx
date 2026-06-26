"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "motion/react";

const workflowItems = [
  {
    title: "Find jobs that actually fit",
    description:
      "Search by title and location or paste a job link. Get matched roles you can quickly scan.",
  },
  {
    title: "Tailor resumes faster",
    description:
      "Create role specific resumes without starting from scratch. Adjust once and generate in seconds.",
  },
  {
    title: "Keep track of every application",
    description:
      "Keep a clear view of every job you've found, tailored. Your activity and progress all stay in one simple place.",
  },
];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="px-4 sm:px-6 lg:px-8">
      <div className="landing-panel landing-grid mx-auto grid max-w-[1440px] overflow-hidden lg:grid-cols-[1fr_1.08fr]">
        <div className="bg-surface">
          <div className="border-b border-border px-8 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-md text-[clamp(1.6rem,4vw,2.8rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-text-slate"
            >
              Manage Your Job Search With Ease
            </motion.h2>
          </div>

          <div>
            {workflowItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="border-b border-border px-8 py-6 sm:px-10 lg:px-12"
              >
                <div
                  className={`max-w-md ${
                    index === 0 ? "border-l-2 border-accent pl-4" : "pl-5"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ delay: 0.3 + index * 0.12, type: "spring", stiffness: 300 }}
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent"
                    >
                      {index + 1}
                    </motion.span>
                    <h3 className="text-base font-semibold leading-6 text-text-primary">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-6 text-text-secondary">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="bg-surface-tertiary px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12"
        >
          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="landing-card-shadow overflow-hidden rounded-[18px] border border-border bg-surface"
          >
            <Image
              src="/images/jobs-lists.png"
              alt="Job matches list interface"
              width={2364}
              height={1778}
              className="h-auto w-full"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}