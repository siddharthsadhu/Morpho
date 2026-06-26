"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, ExternalLink, Loader2 } from "lucide-react";
import { toast } from "sonner";

type Props = {
  jobId: string;
  applyUrl: string | null;
  company: string;
};

export function MarkAsAppliedButton({ jobId, applyUrl, company }: Props) {
  const [status, setStatus] = useState<"idle" | "loading" | "applied" | "duplicate" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleMarkApplied = useCallback(async () => {
    setStatus("loading");
    setErrorMessage(null);

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ job_id: jobId }),
      });

      const json = await res.json();

      if (res.status === 409) {
        setStatus("duplicate");
        setTimeout(() => setStatus("idle"), 3000);
        return;
      }

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(json.error ?? "Could not save. Please try again.");
        setTimeout(() => setStatus("idle"), 3000);
        return;
      }

      setStatus("applied");
      toast.success(`Marked as applied to ${company}`, {
        action: {
          label: "View All",
          onClick: () => window.open("/applications", "_self"),
        },
        duration: 5000,
      });
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again.");
      setTimeout(() => setStatus("idle"), 3000);
    }
  }, [jobId]);

  return (
    <div className="flex flex-col gap-3">
      {/* Apply Now — external */}
      {applyUrl && (
        <a
          href={applyUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-accent to-accent-dark px-4 py-3 text-sm font-medium text-accent-foreground shadow-[0_4px_14px_rgba(124,92,252,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(124,92,252,0.35)] active:translate-y-0 active:shadow-[0_2px_8px_rgba(124,92,252,0.2)]"
        >
          <ExternalLink className="h-4 w-4" />
          Apply Now at {company}
        </a>
      )}

      {/* Mark as Applied — internal tracking */}
      <AnimatePresence mode="wait">
        {status === "applied" ? (
          <motion.div
            key="applied"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-success bg-success/10 px-4 py-3 text-sm font-medium text-success-foreground"
          >
            <CheckCircle2 className="h-4 w-4" />
            Application Tracked ✓
          </motion.div>
        ) : status === "duplicate" ? (
          <motion.div
            key="duplicate"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-warning bg-warning/10 px-4 py-3 text-sm font-medium text-warning-foreground"
          >
            Already tracked
          </motion.div>
        ) : status === "loading" ? (
          <motion.button
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            disabled
            className="inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-border bg-surface px-4 py-3 text-sm font-medium text-text-muted"
          >
            <Loader2 className="h-4 w-4 animate-spin" />
            Saving...
          </motion.button>
        ) : status === "error" ? (
          <motion.div
            key="error"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="rounded-lg border border-error/30 bg-error/5 px-4 py-2.5 text-center text-sm text-error"
          >
            {errorMessage}
          </motion.div>
        ) : (
          <motion.button
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleMarkApplied}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-border bg-surface px-4 py-3 text-sm font-medium text-text-primary transition-all duration-200 hover:border-accent/30 hover:text-accent hover:bg-accent-light/30 active:scale-[0.98]"
          >
            <CheckCircle2 className="h-4 w-4 text-text-muted" />
            Mark as Applied
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
