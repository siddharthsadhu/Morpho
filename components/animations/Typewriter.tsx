"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";

type Props = {
  text: string;
  speed?: number;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
};

export function Typewriter({
  text,
  speed = 40,
  className = "",
  as: Tag = "p",
  delay = 0,
}: Props) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    let i = 0;

    function tick() {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
        timeout = setTimeout(tick, speed);
      }
    }

    const startTimeout = setTimeout(tick, delay * 1000);

    return () => {
      clearTimeout(timeout);
      clearTimeout(startTimeout);
    };
  }, [text, speed, delay]);

  return (
    <Tag className={className}>
      {displayed}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
        className="inline-block text-accent"
      >
        |
      </motion.span>
    </Tag>
  );
}
