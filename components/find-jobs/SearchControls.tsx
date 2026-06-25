"use client";

import { motion, AnimatePresence } from "motion/react";
import { Search, Loader2, Clock, X } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/store";

type Props = {
  onSearch: (jobTitle: string, location: string) => void;
  isSearching: boolean;
  successMessage: string | null;
};

export function SearchControls({ onSearch, isSearching, successMessage }: Props) {
  const [jobTitle, setJobTitle] = useState("");
  const [location, setLocation] = useState("");
  const [showHistory, setShowHistory] = useState(false);
  const searchHistory = useStore((s) => s.searchHistory);
  const addSearch = useStore((s) => s.addSearch);
  const clearSearchHistory = useStore((s) => s.clearSearchHistory);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!jobTitle.trim()) return;
    addSearch(`${jobTitle.trim()}${location ? ` in ${location.trim()}` : ""}`);
    setShowHistory(false);
    onSearch(jobTitle.trim(), location.trim());
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-border bg-surface p-6 shadow-card"
    >
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_1fr_auto]">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium uppercase tracking-wide text-text-secondary">Job Title</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" aria-hidden="true" />
              <motion.input
                whileFocus={{ scale: 1.01 }}
                type="text"
                name="jobTitle"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                onFocus={() => setShowHistory(true)}
                onBlur={() => setTimeout(() => setShowHistory(false), 200)}
                placeholder="Frontend Engineer"
                className="w-full rounded-lg border border-border bg-surface py-2 pl-9 pr-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
              />
              {/* Search history dropdown */}
              <AnimatePresence>
                {showHistory && searchHistory.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="absolute left-0 right-0 top-full z-20 mt-1 overflow-hidden rounded-lg border border-border bg-surface shadow-lg"
                  >
                    <div className="flex items-center justify-between border-b border-border px-3 py-2">
                      <span className="text-xs font-medium text-text-muted">Recent Searches</span>
                      <button
                        type="button"
                        onClick={clearSearchHistory}
                        className="text-xs text-text-muted hover:text-text-primary"
                      >
                        Clear
                      </button>
                    </div>
                    {searchHistory.map((item, i) => (
                      <button
                        key={i}
                        type="button"
                        onMouseDown={() => {
                          const parts = item.query.split(" in ");
                          setJobTitle(parts[0]);
                          if (parts[1]) setLocation(parts[1]);
                          setShowHistory(false);
                        }}
                        className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-text-primary hover:bg-surface-secondary"
                      >
                        <Clock className="h-3.5 w-3.5 flex-shrink-0 text-text-muted" />
                        <span className="truncate">{item.query}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium uppercase tracking-wide text-text-secondary">Location</label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              type="text"
              name="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Remote, New York..."
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
            />
          </div>

          <div className="flex items-end">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={isSearching || !jobTitle.trim()}
              className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {isSearching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
              Find Jobs
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {successMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-4 flex items-center gap-2 rounded-lg border border-success-light bg-success-lightest px-4 py-2.5"
            >
              <span className="text-base">✨</span>
              <p className="text-sm font-medium text-success-foreground">{successMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </motion.div>
  );
}
