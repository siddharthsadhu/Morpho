"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FileText, Loader2, CheckCircle2, AlertCircle, RefreshCw, Copy, Check, Pencil, X, Save, Download } from "lucide-react";

type Props = {
  jobId: string;
  initialCoverLetter: string | null;
};

export function CoverLetterSection({ jobId, initialCoverLetter }: Props) {
  const [coverLetter, setCoverLetter] = useState<string | null>(initialCoverLetter);
  const [tone, setTone] = useState<"professional" | "conversational" | "enthusiastic" | "concise">("professional");
  const [editedText, setEditedText] = useState<string>("");
  const [isEditing, setIsEditing] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "generating" | "saving" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Focus and auto-resize textarea when entering edit mode
  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [isEditing]);

  const handleGenerate = useCallback(async () => {
    setStatus("generating");
    setErrorMessage(null);

    try {
      const res = await fetch("/api/cover-letter/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId, tone }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        setStatus("error");
        setErrorMessage(json.error ?? "Could not generate cover letter. Please try again.");
        setTimeout(() => setStatus("idle"), 4000);
        return;
      }

      setCoverLetter(json.data.coverLetter);
      setStatus("success");
      setTimeout(() => setStatus("idle"), 3000);
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again.");
      setTimeout(() => setStatus("idle"), 4000);
    }
  }, [jobId, tone]);

  const handleCopy = useCallback(async () => {
    if (!coverLetter) return;
    try {
      await navigator.clipboard.writeText(coverLetter);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may not be available
    }
  }, [coverLetter]);

  const handleStartEdit = useCallback(() => {
    setEditedText(coverLetter ?? "");
    setIsEditing(true);
  }, [coverLetter]);

  const handleCancelEdit = useCallback(() => {
    setIsEditing(false);
    setEditedText("");
  }, []);

  const handleSave = useCallback(async () => {
    if (!coverLetter) return;
    setStatus("saving");
    setErrorMessage(null);

    try {
      const res = await fetch("/api/cover-letter/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId, text: editedText }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        setStatus("error");
        setErrorMessage(json.error ?? "Could not save cover letter. Please try again.");
        setTimeout(() => setStatus("idle"), 4000);
        return;
      }

      setCoverLetter(json.data.coverLetter);
      setIsEditing(false);
      setEditedText("");
      setStatus("success");
      setTimeout(() => setStatus("idle"), 3000);
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again.");
      setTimeout(() => setStatus("idle"), 4000);
    }
  }, [jobId, editedText, coverLetter]);

  const handleDownload = useCallback(async () => {
    if (!coverLetter) return;
    setDownloading(true);
    try {
      const res = await fetch("/api/cover-letter/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId }),
      });

      if (!res.ok) {
        console.error("Download failed");
        return;
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `cover-letter.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("[cover-letter] download error", err);
    } finally {
      setDownloading(false);
    }
  }, [coverLetter, jobId]);

  const handleTextareaChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setEditedText(e.target.value);
    // Auto-resize
    e.target.style.height = "auto";
    e.target.style.height = `${e.target.scrollHeight}px`;
  }, []);

  const isBusy = status === "generating" || status === "saving";

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-border bg-surface p-6 shadow-card"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-secondary"
          >
            <FileText className="h-4 w-4 text-text-secondary" />
          </motion.div>
          <h2 className="text-base font-semibold leading-6 text-text-primary">Cover Letter</h2>
        </div>

        {coverLetter && !isEditing && (
          <div className="flex items-center gap-2">
            {/* Tone selector */}
            <div className="mr-1 flex items-center gap-1.5">
              <label className="text-[10px] font-medium uppercase tracking-wide text-text-muted">Tone:</label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value as typeof tone)}
                disabled={isBusy}
                className="rounded-md border border-border bg-surface px-2 py-1 text-[11px] text-text-primary focus:outline-none focus:ring-1 focus:ring-accent disabled:opacity-50"
              >
                <option value="professional">Professional</option>
                <option value="conversational">Conversational</option>
                <option value="enthusiastic">Enthusiastic</option>
                <option value="concise">Concise</option>
              </select>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStartEdit}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-text-secondary transition-all duration-200 hover:border-accent/30 hover:text-accent hover:bg-accent-light/30"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-text-secondary transition-all duration-200 hover:border-accent/30 hover:text-accent hover:bg-accent-light/30"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-success" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDownload}
              disabled={downloading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:bg-surface-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {downloading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              {downloading ? "Downloading..." : "PDF"}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleGenerate}
              disabled={isBusy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-accent/20 px-3 py-1.5 text-xs font-medium text-accent transition-all duration-200 hover:bg-accent/10 hover:border-accent/40 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "generating" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <RefreshCw className="h-3.5 w-3.5" />
              )}
              {status === "generating" ? "Generating..." : "Regenerate"}
            </motion.button>
          </div>
        )}

        {coverLetter && isEditing && (
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCancelEdit}
              disabled={isBusy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:bg-surface-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <X className="h-3.5 w-3.5" />
              Cancel
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSave}
              disabled={isBusy || editedText.trim().length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-br from-accent to-accent-dark px-3 py-1.5 text-xs font-medium text-accent-foreground shadow-[0_2px_8px_rgba(124,92,252,0.2)] transition-all duration-200 hover:shadow-[0_4px_12px_rgba(124,92,252,0.3)] active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "saving" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              {status === "saving" ? "Saving..." : "Save"}
            </motion.button>
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {status === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-4 flex items-center gap-2 rounded-lg border border-success/30 bg-success/5 px-4 py-2.5 text-sm text-success-foreground"
          >
            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
            Cover letter saved!
          </motion.div>
        )}

        {status === "error" && (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-4 flex items-center gap-2 rounded-lg border border-error/30 bg-error/5 px-4 py-2.5 text-sm text-error"
          >
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            {errorMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {coverLetter ? (
        isEditing ? (
          <div className="rounded-xl border border-border bg-surface-secondary p-0.5">
            <textarea
              ref={textareaRef}
              value={editedText}
              onChange={handleTextareaChange}
              className="min-h-[300px] w-full resize-y rounded-xl border-0 bg-surface-secondary p-4 text-sm leading-7 text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/50"
              placeholder="Write or paste your cover letter here..."
              disabled={isBusy}
            />
          </div>
        ) : (
          <div className="rounded-xl border border-border bg-surface-secondary p-4">
            <p className="whitespace-pre-wrap text-sm leading-7 text-text-primary">
              {coverLetter}
            </p>
          </div>
        )
      ) : (
        <div className="rounded-xl border border-dashed border-border bg-surface-secondary/50 p-8 text-center">
          <FileText className="mx-auto h-8 w-8 text-text-muted" />
          <p className="mt-3 text-sm text-text-secondary">
            No cover letter yet. Generate a tailored cover letter based on your profile and this job.
          </p>

          {/* Tone selector */}
          <div className="mt-4 flex items-center justify-center gap-2">
            <label className="text-xs font-medium text-text-secondary">Tone:</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value as typeof tone)}
              disabled={isBusy}
              className="rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs text-text-primary focus:outline-none focus:ring-1 focus:ring-accent disabled:opacity-50"
            >
              <option value="professional">Professional</option>
              <option value="conversational">Conversational</option>
              <option value="enthusiastic">Enthusiastic</option>
              <option value="concise">Concise</option>
            </select>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGenerate}
            disabled={isBusy}
            className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-accent to-accent-dark px-5 py-2 text-sm font-medium text-accent-foreground shadow-[0_4px_14px_rgba(124,92,252,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(124,92,252,0.35)] active:translate-y-0 active:shadow-[0_2px_8px_rgba(124,92,252,0.2)] disabled:opacity-60"
          >
            {status === "generating" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <FileText className="h-4 w-4" />
                Generate Cover Letter
              </>
            )}
          </motion.button>
        </div>
      )}
    </motion.section>
  );
}
