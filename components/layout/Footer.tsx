"use client";

import Link from "next/link";
import { motion } from "motion/react";

import { Logo } from "@/components/layout/Logo";

const footerLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="border-x border-b border-border bg-surface"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 py-10 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex">
          <Logo />
        </motion.div>

        <nav className="flex flex-wrap items-center gap-5 text-sm font-medium text-text-secondary">
          {footerLinks.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <Link href={item.href} className="relative transition-colors hover:text-text-primary">
                {item.label}
                <motion.span
                  className="absolute -bottom-0.5 left-0 h-px w-full bg-accent"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
            </motion.div>
          ))}
        </nav>
      </div>
      <div className="border-t border-border px-6 py-4 text-center text-xs text-text-muted md:text-left lg:px-10">
        <p>&copy; {new Date().getFullYear()} Morpho. All rights reserved.</p>
      </div>
    </motion.footer>
  );
}