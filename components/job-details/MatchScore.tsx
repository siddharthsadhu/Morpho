"use client";

import { motion } from "motion/react";
import { Check, Sparkles, X, AlertTriangle } from "lucide-react";

type Props = {
  matchReason: string | null;
  matchedSkills: string[];
  missingSkills: string[];
  matchScore?: number | null;
  skillsScore?: number | null;
  levelScore?: number | null;
  locationScore?: number | null;
  compScore?: number | null;
  redFlags?: string[] | null;
  legitimacy?: string | null;
};

function SkillBadge({ skill, type }: { skill: string; type: "matched" | "missing" }) {
  const isMatched = type === "matched";
  const Icon = isMatched ? Check : X;
  const className = isMatched ? "bg-success-lightest text-success-foreground" : "bg-accent-muted text-accent";
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${className}`}>
      <Icon className="h-3 w-3" />{skill}
    </span>
  );
}

function DimensionBar({ label, value }: { label: string; value: number | null | undefined }) {
  const v = value ?? 0;
  const hasValue = value != null;
  const color = hasValue ? (v >= 70 ? "bg-success" : v >= 50 ? "bg-warning" : "bg-error/80") : "bg-border-light";
  const width = hasValue ? `${v}%` : "0%";
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <span className="text-xs font-medium text-text-secondary">{label}</span>
        <span className="text-xs font-semibold tabular-nums text-text-primary">{hasValue ? `${value}%` : "N/A"}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-border-light">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: width }} />
      </div>
    </div>
  );
}

export function MatchScore({ matchReason, matchedSkills, missingSkills, matchScore, skillsScore, levelScore, locationScore, compScore, redFlags, legitimacy }: Props) {
  const hasDimensions = (skillsScore != null && skillsScore > 0) || 
                       (levelScore != null && levelScore > 0) || 
                       (locationScore != null && locationScore > 0) || 
                       (compScore != null && compScore > 0);

  return (
    <>
      {hasDimensions && (
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -2 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="rounded-2xl border border-border bg-surface p-6 shadow-card">
          <motion.div initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="flex h-8 w-8 items-center justify-center rounded-full bg-success-lightest">
                <Sparkles className="h-4 w-4 text-success" />
              </motion.div>
              <h2 className="text-xs font-semibold uppercase leading-4 tracking-wide text-text-secondary">Match Breakdown</h2>
            </div>
            {legitimacy && legitimacy !== "high" && (
              <motion.span initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${legitimacy === "suspicious" ? "border-error/30 bg-error/10 text-error" : "border-warning/30 bg-warning/10 text-warning-dark"}`}>
                <AlertTriangle className="h-3 w-3" />{legitimacy === "suspicious" ? "Stale posting" : "Old posting"}
              </motion.span>
            )}
          </motion.div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <DimensionBar label="Skills match" value={skillsScore} />
            <DimensionBar label="Level fit" value={levelScore} />
            <DimensionBar label="Location fit" value={locationScore} />
            <DimensionBar label="Compensation" value={compScore} />
            {!hasDimensions && (
              <p className="col-span-full text-xs text-text-muted">Detailed breakdown not available for this role.</p>
            )}
          </motion.div>
          {matchScore != null && (
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-4 text-xs text-text-muted">
              Overall score: <span className="font-semibold tabular-nums text-text-primary">{matchScore}%</span> (weighted: 35% skills + 30% level + 25% location + 10% comp)
            </motion.p>
          )}
        </motion.section>
      )}

      {redFlags && redFlags.length > 0 && (
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -2 }} transition={{ duration: 0.4, delay: 0.1 }} className="rounded-2xl border border-error/30 bg-error/5 p-6 shadow-card">
          <motion.h2 initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="mb-3 text-xs font-semibold uppercase leading-4 tracking-wide text-error">Red flags</motion.h2>
          <ul className="space-y-2">
            {redFlags.map((flag, i) => (
              <motion.li key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-start gap-2 text-sm text-text-primary">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-error" /><span>{flag}</span>
              </motion.li>
            ))}
          </ul>
        </motion.section>
      )}

      <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -2 }} transition={{ duration: 0.4, delay: 0.2 }} className="rounded-2xl border border-border bg-surface p-6 shadow-card">
        <motion.div initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="mb-5 flex items-center gap-3">
          <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} className="flex h-8 w-8 items-center justify-center rounded-full bg-success-lightest">
            <Sparkles className="h-4 w-4 text-success" />
          </motion.div>
          <h2 className="text-xs font-semibold uppercase leading-4 tracking-wide text-text-secondary">AI Match Reasoning</h2>
        </motion.div>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-sm font-medium leading-6 text-text-primary">
          {matchReason ?? "No match reasoning is available for this role yet."}
        </motion.p>
      </motion.section>

      <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -2 }} transition={{ duration: 0.4, delay: 0.3 }} className="rounded-2xl border border-border bg-surface p-6 shadow-card">
        <motion.h2 initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="text-xs font-semibold uppercase leading-4 tracking-wide text-text-secondary">Required Skills vs Your Profile</motion.h2>
        <div className="mt-5 flex flex-col gap-4">
          <div>
            <p className="mb-2 text-xs font-medium leading-4 text-text-muted">You have</p>
            {matchedSkills.length > 0 ? (
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex flex-wrap gap-2">
                {matchedSkills.map((skill) => <SkillBadge key={skill} skill={skill} type="matched" />)}
              </motion.div>
            ) : <p className="text-sm text-text-muted">No matched skills were recorded.</p>}
          </div>
          <div>
            <p className="mb-2 text-xs font-medium leading-4 text-text-muted">Gap skills</p>
            {missingSkills.length > 0 ? (
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex flex-wrap gap-2">
                {missingSkills.map((skill) => <SkillBadge key={skill} skill={skill} type="missing" />)}
              </motion.div>
            ) : <p className="text-sm text-text-muted">No gap skills were recorded.</p>}
          </div>
        </div>
      </motion.section>
    </>
  );
}