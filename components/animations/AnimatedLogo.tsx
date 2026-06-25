"use client";

import { motion } from "motion/react";

export function AnimatedLogo() {
  return (
    <motion.svg
      viewBox="0 0 100 100"
      className="h-16 w-16"
      initial={{ rotate: 0 }}
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
    >
      {/* Outer triangle */}
      <motion.path
        d="M50 10 L90 90 L10 90 Z"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="2"
        initial={{ pathLength: 0, opacity: 0.6 }}
        animate={{ pathLength: 1, opacity: 0.6 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      {/* Inner circle */}
      <motion.circle
        cx="50"
        cy="60"
        r="12"
        fill="none"
        stroke="var(--color-info)"
        strokeWidth="2"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 200, damping: 15 }}
      />
      {/* Center dot */}
      <motion.circle
        cx="50"
        cy="60"
        r="4"
        fill="var(--color-accent)"
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.2, 1] }}
        transition={{ delay: 0.8, type: "spring", stiffness: 400, damping: 10 }}
      />
      {/* Floating dots */}
      {[
        { cx: 30, cy: 45, delay: 1 },
        { cx: 70, cy: 45, delay: 1.2 },
        { cx: 50, cy: 30, delay: 1.4 },
      ].map((dot, i) => (
        <motion.circle
          key={i}
          cx={dot.cx}
          cy={dot.cy}
          r="2"
          fill="var(--color-accent)"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.8, 0] }}
          transition={{
            duration: 2,
            delay: dot.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </motion.svg>
  );
}
