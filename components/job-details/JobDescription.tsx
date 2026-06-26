"use client";

import { motion } from "motion/react";
import { FileText, ExternalLink } from "lucide-react";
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

function extractBulletPoints(text: string): string[] {
  const items: string[] = [];
  const lines = text.split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith('-') || trimmed.startsWith('•') || trimmed.startsWith('*')) {
      items.push(trimmed.replace(/^[-•*]\s*/, ''));
    } else if (/^\d+\./.test(trimmed)) {
      items.push(trimmed.replace(/^\d+\.\s*/, ''));
    }
  }
  return items;
}

function formatDescription(text: string): string {
  const lines = text.split('\n');
  const formatted: string[] = [];
  let inList = false;
  let listItems: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      if (inList && listItems.length > 0) {
        formatted.push(`<ul class="list-disc pl-5 space-y-1 my-2">${listItems.map(i => `<li>${i}</li>`).join('')}</ul>`);
        listItems = [];
        inList = false;
      }
      formatted.push('<div class="h-4"></div>');
      continue;
    }
    if (trimmed.startsWith('-') || trimmed.startsWith('•') || trimmed.startsWith('*') || /^\d+\./.test(trimmed)) {
      const item = trimmed.replace(/^[-•*]\s*/, '').replace(/^\d+\.\s*/, '');
      listItems.push(item);
      inList = true;
    } else {
      if (inList && listItems.length > 0) {
        formatted.push(`<ul class="list-disc pl-5 space-y-1 my-2">${listItems.map(i => `<li>${i}</li>`).join('')}</ul>`);
        listItems = [];
        inList = false;
      }
      formatted.push(`<p class="mb-2">${trimmed}</p>`);
    }
  }
  if (inList && listItems.length > 0) {
    formatted.push(`<ul class="list-disc pl-5 space-y-1 my-2">${listItems.map(i => `<li>${i}</li>`).join('')}</ul>`);
  }
  return formatted.join('');
}

function BulletList({ section }: { section: BulletSection }) {
  if (section.items.length === 0) return null;
  return (
    <div className="mt-6">
      <h3 className="text-sm font-semibold leading-5 text-text-primary">{section.title}</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm font-medium leading-6 text-text-primary">
        {section.items.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    </div>
  );
}

export function JobDescription({ aboutRole, responsibilities, requirements, niceToHave, benefits, sourceUrl }: Props) {
  const hasStructuredData = responsibilities.length > 0 || requirements.length > 0 || niceToHave.length > 0 || benefits.length > 0;
  
  const sections: BulletSection[] = [
    { title: "Responsibilities", items: responsibilities },
    { title: "Requirements", items: requirements },
    { title: "Nice to Have", items: niceToHave },
    { title: "Benefits", items: benefits },
  ].filter(s => s.items.length > 0);

  const shouldShowFullPostLink = sourceUrl && aboutRole && aboutRole.length > 800;

  return (
    <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -2 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="rounded-2xl border border-border bg-surface p-6 shadow-card">
      <motion.div initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div whileHover={{ rotate: 10, scale: 1.1 }} transition={{ type: "spring", stiffness: 400, damping: 10 }} className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-secondary">
            <FileText className="h-4 w-4 text-text-secondary" />
          </motion.div>
          <h2 className="text-base font-semibold leading-6 text-text-primary">Job Description</h2>
        </div>
        {sourceUrl && (
          <Link href={sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-accent-dark">
            <ExternalLink className="h-3.5 w-3.5" />
            Original Post
          </Link>
        )}
      </motion.div>

      {aboutRole ? (
        <div className="text-sm font-medium leading-6 text-text-primary">
          {hasStructuredData ? (
            <>
              <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: formatDescription(aboutRole) }} />
              {sections.map((section, index) => (
                <motion.div key={section.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                  <BulletList section={section} />
                </motion.div>
              ))}
            </>
          ) : (
            <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: formatDescription(aboutRole) }} />
          )}
        </div>
      ) : (
        <p className="text-sm text-text-muted">No description available.</p>
      )}

      {shouldShowFullPostLink && (
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-6 rounded-lg border border-border bg-surface-secondary p-4">
          <p className="text-sm leading-6 text-text-secondary">This job board provided a preview. Open the original listing to read the full description.</p>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link href={sourceUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-10 items-center justify-center rounded-lg border border-border bg-surface px-4 py-2 text-sm font-semibold text-text-primary transition-all duration-200 hover:border-accent/30 hover:text-accent hover:bg-accent-light/30 active:scale-[0.98]">
              View Full Job Post
            </Link>
          </motion.div>
        </motion.div>
      )}
    </motion.section>
  );
}
