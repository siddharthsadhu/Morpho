"use client";

import { motion } from "motion/react";
import { FileText } from "lucide-react";
import Link from "next/link";

type Props = {
  aboutRole: string | null;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  benefits: string[];
  sourceUrl: string | null;
};

type BulletSection = { title: string; items: string[] };

function isTruncatedPreview(description: string | null): boolean {
  if (!description) return false;
  const trimmed = description.trim();
  return trimmed.endsWith("…") || trimmed.endsWith("...");
}

function BulletList({ section }: { section: BulletSection }) {
  if (section.items.length === 0) return null;
  return (
    <div className="mt-6">
      <h3 className="text-sm font-semibold leading-5 text-text-primary">{section.title}</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm font-medium leading-6 text-text-primary">
        {section.items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}

export function JobDescription({ aboutRole, responsibilities, requirements, niceToHave, benefits, sourceUrl }: Props) {
  const shouldShowFullPostLink = isTruncatedPreview(aboutRole) && sourceUrl;
  const sections: BulletSection[] = [
    { title: "Responsibilities", items: responsibilities },
    { title: "Requirements", items: requirements },
    { title: "Nice to Have", items: niceToHave },
    { title: "Benefits", items: benefits },
  ];

  return (
    <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -2 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="rounded-2xl border border-border bg-surface p-6 shadow-card">
      <motion.div initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="mb-6 flex items-center gap-3">
        <motion.div whileHover={{ rotate: 10, scale: 1.1 }} transition={{ type: "spring", stiffness: 400, damping: 10 }} className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-secondary">
          <FileText className="h-4 w-4 text-text-secondary" />
        </motion.div>
        <h2 className="text-base font-semibold leading-6 text-text-primary">Job Description</h2>
      </motion.div>
      <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="whitespace-pre-line text-sm font-medium leading-6 text-text-primary">
        {aboutRole ?? "No job description is available for this role yet."}
      </motion.p>
      {sections.map((section, index) => (
        <motion.div key={section.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
          <BulletList section={section} />
        </motion.div>
      ))}
      {shouldShowFullPostLink && (
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-6 rounded-lg border border-border bg-surface-secondary p-4">
          <p className="text-sm leading-6 text-text-secondary">This job board provided a preview that ends mid-sentence. Open the original listing to read the full description.</p>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link href={sourceUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-10 items-center justify-center rounded-lg border border-border bg-surface px-4 py-2 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-secondary">
              View Full Job Post
            </Link>
          </motion.div>
        </motion.div>
      )}
    </motion.section>
  );
}