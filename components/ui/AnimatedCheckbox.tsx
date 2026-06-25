"use client";

import { motion, AnimatePresence } from "motion/react";

type Props = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  id?: string;
};

export function AnimatedCheckbox({ checked, onChange, label, id }: Props) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center gap-2.5 select-none"
    >
      <motion.button
        type="button"
        role="checkbox"
        id={id}
        aria-checked={checked}
        whileTap={{ scale: 0.9 }}
        onClick={() => onChange(!checked)}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            onChange(!checked);
          }
        }}
        className={`relative flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md border-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          checked
            ? "border-accent bg-accent"
            : "border-border bg-surface hover:border-accent/50"
        }`}
      >
        <AnimatePresence>
          {checked && (
            <motion.svg
              key="checkmark"
              initial={{ scale: 0, rotate: -180, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0, rotate: 180, opacity: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 15 }}
              className="h-3 w-3 text-accent-foreground"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <motion.path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              />
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.button>
      {label && (
        <span className="text-sm font-medium text-text-primary">{label}</span>
      )}
    </label>
  );
}
