"use client";

import { motion, useScroll, useTransform } from "motion/react";

/**
 * Returns scroll-driven motion values for parallax, opacity, and scale effects.
 * Usage: pass `style={{ y, opacity }}` to a motion.div.
 */
export function useScrollAnimation(containerRef?: React.RefObject<HTMLElement | null>) {
  const { scrollY } = useScroll({
    container: containerRef ?? undefined,
  });

  // Parallax — background moves slower than foreground
  const y = useTransform(scrollY, [0, 1000], [0, 150]);

  // Opacity fade
  const opacity = useTransform(scrollY, [0, 300, 600], [1, 0.6, 0.3]);

  // Scale shrink
  const scale = useTransform(scrollY, [0, 500], [1, 0.85]);

  // Rotation
  const rotate = useTransform(scrollY, [0, 1000], [0, 5]);

  return { y, opacity, scale, rotate };
}

/**
 * Scroll-triggered variants for staggered children animation.
 * Usage:
 *   <motion.div variants={staggerContainer} initial="hidden" whileInView="visible">
 *     <motion.div variants={fadeInUp} />
 *     <motion.div variants={fadeInUp} />
 *   </motion.div>
 */
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

export const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export const fadeInLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export const fadeInRight = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};
