"use client";

import { motion } from "motion/react";

type Props = {
  enabled: boolean;
  onToggle: () => void;
  label?: string;
  id?: string;
};

export function Toggle({ enabled, onToggle, label, id }: Props) {
  return (
    <label
      htmlFor={id}
      className="inline-flex cursor-pointer items-center gap-2.5 select-none"
    >
      <motion.button
        type="button"
        role="switch"
        id={id}
        aria-checked={enabled}
        whileTap={{ scale: 0.95 }}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            onToggle();
          }
        }}
        className={`relative h-6 w-11 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          enabled ? "bg-accent" : "bg-border"
        }`}
      >
        <motion.div
          className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm"
          animate={{ x: enabled ? 20 : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </motion.button>
      {label && (
        <span className="text-sm font-medium text-text-primary">{label}</span>
      )}
    </label>
  );
}
