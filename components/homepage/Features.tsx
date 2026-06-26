"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "motion/react";

const featureItems = [
  {
    title: "Understand your match score",
    description:
      "See how your profile lines up with each role before you apply. Get a clear breakdown of what fits and what's missing.",
  },
  {
    title: "Generate cover letters quickly",
    description:
      "Write letters that feel natural and specific to each role, you can edit or regenerate anytime.",
  },
  {
    title: "Focus on the right roles",
    description:
      "Filter out low fit jobs and stay on the ones that actually matter. Spend less time sorting and more time applying.",
  },
];

export function Features() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="px-4 sm:px-6 lg:px-8">
      <div className="landing-panel landing-grid mx-auto grid max-w-[1440px] overflow-hidden lg:grid-cols-[1.02fr_1fr]">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="bg-surface-tertiary px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-14"
        >
          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="mx-auto max-w-[590px] overflow-hidden rounded-[22px] border border-border bg-surface"
          >
            <Image
              src="/images/agnet-log.png"
              alt="JobPilot agent log output"
              width={2144}
              height={1656}
              className="h-auto w-full"
            />
          </motion.div>
        </motion.div>

        <div className="bg-surface">
          <div className="border-b border-border px-8 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-lg text-[clamp(1.6rem,4vw,2.8rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-text-slate"
            >
              Apply With More Confidence, Every Time
            </motion.h2>
          </div>

          <div>
            {featureItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="border-b border-border px-8 py-6 sm:px-10 lg:px-12"
              >
                <div
                  className={`max-w-xl ${
                    index === 1 ? "border-l-2 border-success pl-4" : "pl-5"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ delay: 0.3 + index * 0.12, type: "spring", stiffness: 300 }}
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-success/10 text-xs font-bold text-success"
                    >
                      ✓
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
      </div>
    </section>
  );
}