"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

type Props = {
  href?: string;
};

export function Logo({ href = "/" }: Props) {
  return (
    <Link href={href} aria-label="Morpho home" className="inline-flex items-center">
      <motion.div
        whileHover={{ scale: 1.08, rotate: -2 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
        className="relative flex items-center"
      >
        <Image
          src="/Morpho_Logo_Crop.png"
          alt="Morpho"
          priority
          width={160}
          height={40}
          className="relative h-9 w-auto object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]"
          style={{ width: "auto", height: "100%" }}
        />
      </motion.div>
    </Link>
  );
}