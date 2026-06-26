"use client";

import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Search, MoreVertical, Trash2, Calendar, Building2, Briefcase, TrendingUp, Loader2, CheckCircle2, AlertCircle, X, FileText, ExternalLink, Clock, Pencil, Save, Download, RefreshCw } from "lucide-react";

type Application = {
  id: string;
  user_id: string;
  job_id: string;
  status: "applied" | "interview" | "offer" | "rejected";
  cover_letter: string | null;
  applied_at: string;
  updated_at: string;
  notes: string | null;
  job?: {
    title: string;
    company: string;
    location: string;
    match_score: number | null;
  };
};

type StatusFilter = "all" | "applied" | "interview" | "offer" | "rejected";

const STATUS_COLORS = {
  applied: {
    bg: "var(--color-info-lightest)",
    text: "var(--color-info-foreground)",
    border: "var(--color-info-light)",
  },
  interview: {
    bg: "var(--color-warning-lightest)",
    text: "var(--color-warning)",
    border: "var(--color-warning-light)",
  },
  offer: {
    bg: "var(--color-success-lightest)",
    text: "var(--color-success-foreground)",
    border: "var(--color-success-light)",
  },
  rejected: {
    bg: "var(--color-error-lightest)",
    text: "var(--color-error)",
    border: "var(--color-error-light)",
  },
} as const;

const STATUS_CONFIG = {
  applied: { label: "Applied", icon: Calendar },
  interview: { label: "Interview", icon: TrendingUp },
  offer: { label: "Offer", icon: Briefcase },
  rejected: { label: "Rejected", icon: Building2 },
};

export function ApplicationsClient({ initialApplications }: { initialApplications: Application[] }) {
  const [applications, setApplications] = useState<Application[]>(initialApplications);
  const [isLoading, setIsLoading] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [availableJobs, setAvailableJobs] = useState<Array<{ id: string; title: string; company: string; location: string; match_score: number | null }>>([]);
  const [isLoadingJobs, setIsLoadingJobs] = useState(false);
  const [jobSearch, setJobSearch] = useState("");
  const [addingJobId, setAddingJobId] = useState<string | null>(null);
  const [coverLetterTone, setCoverLetterTone] = useState<"professional" | "conversational" | "enthusiastic" | "concise">("professional");
  const [generatingLetter, setGeneratingLetter] = useState(false);
  const [editingCoverLetter, setEditingCoverLetter] = useState(false);
  const [editingCoverLetterText, setEditingCoverLetterText] = useState("");
  const [savingCoverLetter, setSavingCoverLetter] = useState(false);
  const [downloadingCoverLetter, setDownloadingCoverLetter] = useState(false);
  const coverLetterTextareaRef = useRef<HTMLTextAreaElement>(null);
  const [events, setEvents] = useState<Array<{ id: string; event_type: string; event_data: Record<string, unknown> | null; created_at: string }>>([]);
  const [loadingEvents, setLoadingEvents] = useState(false);
  const [modalTab, setModalTab] = useState("details");

  // Filter applications
  const filteredApps = useMemo(() => {
    let filtered = applications;
    
    if (searchQuery) {
      filtered = filtered.filter(app => 
        app.job?.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.job?.company?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (statusFilter !== "all") {
      filtered = filtered.filter(app => app.status === statusFilter);
    }
    
    return filtered;
  }, [applications, searchQuery, statusFilter]);

  const handleStatusChange = async (appId: string, newStatus: Application["status"]) => {
    try {
      const res = await fetch(`/api/applications/${appId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      
      if (res.ok) {
        setApplications(prev => prev.map(app => 
          app.id === appId ? { ...app, status: newStatus, updated_at: new Date().toISOString() } : app
        ));
      }
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  const handleDelete = async (appId: string) => {
    setDeleteConfirmId(null);
    setSaveFeedback(null);
    
    try {
      const res = await fetch(`/api/applications/${appId}`, {
        method: "DELETE",
      });
      
      if (res.ok) {
        setApplications(prev => prev.filter(app => app.id !== appId));
        setSelectedApp(null);
        setSaveFeedback({ type: "success", message: "Application deleted successfully." });
        setTimeout(() => setSaveFeedback(null), 3000);
      } else {
        const json = await res.json();
        setSaveFeedback({ type: "error", message: json.error ?? "Failed to delete application." });
      }
    } catch (error) {
      console.error("Failed to delete application:", error);
      setSaveFeedback({ type: "error", message: "Network error. Please try again." });
    }
  };

  // Fetch available jobs when modal opens
  useEffect(() => {
    if (!showAddModal) return;
    setIsLoadingJobs(true);
    fetch("/api/jobs?not_applied=true&sortOption=newest&page=1")
      .then((r) => r.json())
      .then((json) => {
        if (json.success) {
          setAvailableJobs(json.data.jobs);
        }
      })
      .catch(() => {})
      .finally(() => setIsLoadingJobs(false));
  }, [showAddModal]);

  const handleAddJob = useCallback(async (jobId: string) => {
    setAddingJobId(jobId);
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ job_id: jobId }),
      });

      const json = await res.json();

      if (res.status === 409) {
        setSaveFeedback({ type: "error", message: "Already applied to this job!" });
        setTimeout(() => setSaveFeedback(null), 3000);
        return;
      }

      if (!res.ok) {
        setSaveFeedback({ type: "error", message: json.error ?? "Failed to add application." });
        setTimeout(() => setSaveFeedback(null), 3000);
        return;
      }

      // Add to local state and close modal
      const newApp = json.data as Application | undefined;
      if (newApp) {
        const job = availableJobs.find((j) => j.id === jobId);
        setApplications((prev) => [
          {
            ...newApp,
            job: job
              ? { title: job.title, company: job.company, location: job.location, match_score: job.match_score }
              : undefined,
          },
          ...prev,
        ]);
      }
      setAvailableJobs((prev) => prev.filter((j) => j.id !== jobId));
      setSaveFeedback({ type: "success", message: "Application added!" });
      setTimeout(() => setSaveFeedback(null), 3000);
    } catch {
      setSaveFeedback({ type: "error", message: "Network error. Please try again." });
      setTimeout(() => setSaveFeedback(null), 3000);
    } finally {
      setAddingJobId(null);
    }
  }, [availableJobs]);

  const filteredAvailableJobs = useMemo(() => {
    if (!jobSearch) return availableJobs;
    const q = jobSearch.toLowerCase();
    return availableJobs.filter(
      (j) =>
        j.title?.toLowerCase().includes(q) ||
        j.company?.toLowerCase().includes(q),
    );
  }, [availableJobs, jobSearch]);

  // Fetch events when an application is selected
  useEffect(() => {
    if (!selectedApp) {
      setEvents([]);
      return;
    }
    setLoadingEvents(true);
    fetch(`/api/applications/${selectedApp.id}/events`)
      .then((r) => r.json())
      .then((json) => {
        if (json.success) {
          setEvents(json.data ?? []);
        }
      })
      .catch(() => {})
      .finally(() => setLoadingEvents(false));
  }, [selectedApp]);

  const handleGenerateCoverLetter = useCallback(async () => {
    const app = selectedApp;
    if (!app?.job_id) return;
    setGeneratingLetter(true);
    try {
      const res = await fetch("/api/cover-letter/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId: app.job_id, tone: coverLetterTone }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setSaveFeedback({ type: "error", message: json.error ?? "Failed to generate cover letter." });
        setTimeout(() => setSaveFeedback(null), 3000);
        return;
      }
      // Update local state with the generated letter
      setSelectedApp((prev) => prev ? { ...prev, cover_letter: json.data.coverLetter } : null);
      setApplications((prev) =>
        prev.map((a) =>
          a.id === app.id ? { ...a, cover_letter: json.data.coverLetter } : a,
        ),
      );
      setSaveFeedback({ type: "success", message: "Cover letter generated!" });
      setTimeout(() => setSaveFeedback(null), 3000);
    } catch {
      setSaveFeedback({ type: "error", message: "Network error. Could not generate cover letter." });
      setTimeout(() => setSaveFeedback(null), 3000);
    } finally {
      setGeneratingLetter(false);
    }
  }, [selectedApp?.job_id, selectedApp?.id, coverLetterTone]);

  // Auto-focus and resize textarea when entering edit mode
  useEffect(() => {
    if (editingCoverLetter && coverLetterTextareaRef.current) {
      coverLetterTextareaRef.current.focus();
      coverLetterTextareaRef.current.style.height = "auto";
      coverLetterTextareaRef.current.style.height = `${coverLetterTextareaRef.current.scrollHeight}px`;
    }
  }, [editingCoverLetter]);

  const handleStartEditCoverLetter = useCallback(() => {
    const app = selectedApp;
    if (!app?.cover_letter) return;
    setEditingCoverLetterText(app.cover_letter);
    setEditingCoverLetter(true);
  }, [selectedApp]);

  const handleCancelEditCoverLetter = useCallback(() => {
    setEditingCoverLetter(false);
    setEditingCoverLetterText("");
  }, []);

  const handleSaveCoverLetter = useCallback(async () => {
    const app = selectedApp;
    if (!app?.job_id) return;
    setSavingCoverLetter(true);
    try {
      const res = await fetch("/api/cover-letter/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId: app.job_id, text: editingCoverLetterText }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setSaveFeedback({ type: "error", message: json.error ?? "Failed to save cover letter." });
        setTimeout(() => setSaveFeedback(null), 3000);
        return;
      }
      // Update local state
      setSelectedApp((prev) => prev ? { ...prev, cover_letter: json.data.coverLetter } : null);
      setApplications((prev) =>
        prev.map((a) =>
          a.id === app.id ? { ...a, cover_letter: json.data.coverLetter } : a,
        ),
      );
      setEditingCoverLetter(false);
      setEditingCoverLetterText("");
      setSaveFeedback({ type: "success", message: "Cover letter saved!" });
      setTimeout(() => setSaveFeedback(null), 3000);
    } catch {
      setSaveFeedback({ type: "error", message: "Network error. Could not save cover letter." });
      setTimeout(() => setSaveFeedback(null), 3000);
    } finally {
      setSavingCoverLetter(false);
    }
  }, [selectedApp, editingCoverLetterText]);

  const handleDownloadCoverLetter = useCallback(async () => {
    const app = selectedApp;
    if (!app?.job_id) return;
    setDownloadingCoverLetter(true);
    try {
      const res = await fetch("/api/cover-letter/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId: app.job_id }),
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
      setDownloadingCoverLetter(false);
    }
  }, [selectedApp]);

  const handleSaveNotes = useCallback(async (appId: string, notes: string | null) => {
    setSaveFeedback(null);
    try {
      const res = await fetch(`/api/applications/${appId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes }),
      });
      if (res.ok) {
        setSaveFeedback({ type: "success", message: "Changes saved." });
        setTimeout(() => setSaveFeedback(null), 3000);
      } else {
        const json = await res.json();
        setSaveFeedback({ type: "error", message: json.error ?? "Failed to save." });
      }
    } catch {
      setSaveFeedback({ type: "error", message: "Network error. Could not save." });
    }
  }, []);

  const stats = {
    total: applications.length,
    applied: applications.filter(a => a.status === "applied").length,
    interview: applications.filter(a => a.status === "interview").length,
    offer: applications.filter(a => a.status === "offer").length,
    rejected: applications.filter(a => a.status === "rejected").length,
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
        {[
          { label: "Total", value: stats.total, color: "var(--color-accent-light)" },
          { label: "Applied", value: stats.applied, color: "var(--color-info-lightest)" },
          { label: "Interview", value: stats.interview, color: "var(--color-warning-lightest)" },
          { label: "Offer", value: stats.offer, color: "var(--color-success-lightest)" },
          { label: "Rejected", value: stats.rejected, color: "var(--color-error-lightest)" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`rounded-xl border border-border bg-surface p-4`}
            style={{ backgroundColor: stat.color }}
          >
            <p className="text-xs font-medium text-text-secondary">{stat.label}</p>
            <p className="mt-1 text-2xl font-bold text-text-primary">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search by company or job title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-border bg-surface py-2 pl-9 pr-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>
        
        <div className="flex gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-accent"
          >
            <option value="all">All Status</option>
            <option value="applied">Applied</option>
            <option value="interview">Interview</option>
            <option value="offer">Offer</option>
            <option value="rejected">Rejected</option>
          </select>
          
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 rounded-lg bg-gradient-to-br from-accent to-accent-dark px-4 py-2 text-sm font-medium text-accent-foreground shadow-[0_4px_12px_rgba(124,92,252,0.25)] transition-all duration-200 hover:shadow-[0_6px_18px_rgba(124,92,252,0.35)]"
          >
            <Plus className="h-4 w-4" />
            Add
          </motion.button>
        </div>
      </div>

      {/* Applications List */}
      {saveFeedback && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm ${
            saveFeedback.type === "success"
              ? "border-success/30 bg-success-lightest text-success-foreground"
              : "border-error/30 bg-error-lightest text-error"
          }`}
        >
          {saveFeedback.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
          )}
          <span>{saveFeedback.message}</span>
        </motion.div>
      )}

      {isLoading ? (
        <div className="flex items-center justify-center rounded-2xl border border-border bg-surface py-20">
          <Loader2 className="h-6 w-6 animate-spin text-text-muted" />
        </div>
      ) : filteredApps.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-2xl border border-border bg-surface p-12 text-center"
        >
          <Briefcase className="mx-auto h-12 w-12 text-text-muted" />
          <h3 className="mt-4 text-base font-semibold text-text-primary">No applications found</h3>
          <p className="mt-2 text-sm text-text-secondary">
            {searchQuery ? "Try adjusting your search or filters" : "Start tracking your applications by adding your first one"}
          </p>
        </motion.div>
      ) : (
        <div className="grid gap-4">
          <AnimatePresence>
            {filteredApps.map((app, index) => {
              const statusConfig = STATUS_CONFIG[app.status];
              const StatusIcon = statusConfig.icon;
              
              return (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -2, scale: 1.01 }}
                  className="group relative rounded-2xl border border-border bg-surface p-6 shadow-card transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="text-base font-semibold text-text-primary">
                          {app.job?.title || "Unknown Position"}
                        </h3>
                        <span
                className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium"
                style={{
                  backgroundColor: STATUS_COLORS[app.status].bg,
                  color: STATUS_COLORS[app.status].text,
                  borderColor: STATUS_COLORS[app.status].border,
                }}
              >
                <StatusIcon className="h-3 w-3" />
                {statusConfig.label}
              </span>
                      </div>
                      
                      <div className="mt-2 flex items-center gap-4 text-sm text-text-secondary">
                        <span className="flex items-center gap-1">
                          <Building2 className="h-3.5 w-3.5" />
                          {app.job?.company || "Unknown Company"}
                        </span>
                        {app.job?.location && (
                          <span>{app.job.location}</span>
                        )}
                      </div>
                      
                      <div className="mt-3 flex items-center gap-4 text-xs text-text-muted">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          Applied {new Date(app.applied_at).toLocaleDateString()}
                        </span>
                        {app.job?.match_score !== null && app.job?.match_score !== undefined && (
                          <span className="flex items-center gap-1">
                            <TrendingUp className="h-3 w-3" />
                            {app.job.match_score}% match
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <select
                        value={app.status}
                        onChange={(e) => handleStatusChange(app.id, e.target.value as Application["status"])}
                        className="rounded-lg border border-border bg-surface px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-accent"
                      >
                        <option value="applied">Applied</option>
                        <option value="interview">Interview</option>
                        <option value="offer">Offer</option>
                        <option value="rejected">Rejected</option>
                      </select>
                      
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => { e.stopPropagation(); setSelectedApp(app); }}
                        className="rounded-lg p-2 text-text-secondary hover:bg-surface-secondary"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Application Detail Modal — Tabbed Layout */}
      <AnimatePresence>
        {selectedApp && (
          <motion.div
            key="app-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { setSelectedApp(null); setSaveFeedback(null); setDeleteConfirmId(null); setEditingCoverLetter(false); setEditingCoverLetterText(""); setModalTab("details"); }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          >
            <motion.div
              key="app-modal-card"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-2xl border border-border bg-surface shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-start justify-between border-b border-border px-6 py-4">
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-lg font-semibold text-text-primary">
                    {selectedApp.job?.title || "Application"}
                  </h2>
                  <p className="mt-0.5 flex items-center gap-2 text-sm text-text-secondary">
                    <span className="truncate">{selectedApp.job?.company || "Unknown Company"}</span>
                    {selectedApp.job_id && (
                      <a
                        href={`/find-jobs/${selectedApp.job_id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-accent hover:text-accent-dark transition-colors"
                      >
                        <ExternalLink className="h-3 w-3" />
                        View Job
                      </a>
                    )}
                  </p>
                </div>
                <button
                  onClick={() => { setSelectedApp(null); setEditingCoverLetter(false); setEditingCoverLetterText(""); setModalTab("details"); }}
                  className="ml-4 rounded-lg p-1.5 text-text-secondary hover:bg-surface-secondary transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Tab Bar */}
              <div className="border-b border-border px-4 pt-3 sm:px-6">
                <div className="flex gap-1">
                  {[
                    { id: "details", label: "Details", icon: Briefcase },
                    { id: "cover-letter", label: "Cover Letter", icon: FileText, hasContent: !!selectedApp.cover_letter },
                    { id: "timeline", label: "Timeline", icon: Clock, hasContent: events.length > 0 },
                  ].map((tab) => {
                    const isActive = modalTab === tab.id;
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setModalTab(tab.id)}
                        className={`relative flex items-center gap-1.5 rounded-t-lg px-3 py-2 text-sm font-medium transition-colors ${
                          isActive
                            ? "text-accent"
                            : "text-text-secondary hover:text-text-primary"
                        }`}
                      >
                        {Icon && <Icon className="h-4 w-4" />}
                        {tab.label}
                        {tab.hasContent && (
                          <span className={`ml-0.5 h-1.5 w-1.5 rounded-full ${isActive ? "bg-accent" : "bg-accent/50"}`} />
                        )}
                        {isActive && (
                          <motion.div
                            layoutId="app-modal-active-tab"
                            className="absolute inset-x-0 bottom-0 h-0.5 bg-accent"
                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tab Content */}
              <div className="overflow-y-auto overflow-x-hidden px-6 py-5" style={{ maxHeight: "calc(85vh - 180px)" }}>
                {/* Details Tab */}
                {modalTab === "details" && (
                  <motion.div
                    key="details"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-text-secondary">
                        <TrendingUp className="h-3 w-3" />
                        Status
                      </label>
                      <select
                        value={selectedApp.status}
                        onChange={(e) => {
                          handleStatusChange(selectedApp.id, e.target.value as Application["status"]);
                          setSelectedApp({ ...selectedApp, status: e.target.value as Application["status"] });
                        }}
                        className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
                      >
                        <option value="applied">Applied</option>
                        <option value="interview">Interview</option>
                        <option value="offer">Offer</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-text-secondary">
                        <Pencil className="h-3 w-3" />
                        Notes
                      </label>
                      <textarea
                        value={selectedApp.notes || ""}
                        onChange={(e) => setSelectedApp({ ...selectedApp, notes: e.target.value })}
                        placeholder="Add notes about this application..."
                        rows={4}
                        className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent resize-y"
                      />
                    </div>

                    <div className="flex items-center gap-2 rounded-xl border border-border bg-surface-secondary p-4">
                      <Calendar className="h-4 w-4 text-text-muted shrink-0" />
                      <div className="text-sm text-text-secondary">
                        Applied <span className="font-medium text-text-primary">{new Date(selectedApp.applied_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    {deleteConfirmId === selectedApp.id ? (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-lg border border-error/30 bg-error/5 p-4 text-center"
                      >
                        <p className="mb-3 text-sm font-medium text-error">Delete this application? This cannot be undone.</p>
                        <div className="flex gap-2">
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleDelete(selectedApp.id)}
                            className="flex-1 rounded-lg bg-error py-2 text-sm font-medium text-white"
                          >
                            Yes, delete
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setDeleteConfirmId(null)}
                            className="flex-1 rounded-lg border border-border bg-surface py-2 text-sm font-medium text-text-primary"
                          >
                            Cancel
                          </motion.button>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="flex gap-2 pt-1">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleSaveNotes(selectedApp.id, selectedApp.notes)}
                          className="flex-1 rounded-lg bg-gradient-to-br from-accent to-accent-dark py-2.5 text-sm font-medium text-accent-foreground shadow-[0_2px_8px_rgba(124,92,252,0.2)] transition-all duration-200 hover:shadow-[0_4px_14px_rgba(124,92,252,0.3)] active:scale-[0.98]"
                        >
                          Save Changes
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setDeleteConfirmId(selectedApp.id)}                            className="rounded-lg border border-error/30 bg-error/5 px-4 py-2.5 text-sm font-medium text-error transition-all duration-200 hover:bg-error/10 hover:border-error/50 active:scale-[0.98]"
                          title="Delete application"
                        >
                          <Trash2 className="h-4 w-4" />
                        </motion.button>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* Cover Letter Tab */}
                {modalTab === "cover-letter" && (
                  <motion.div
                    key="cover-letter"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {selectedApp.cover_letter ? (
                      <div>
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                          <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">Cover Letter</label>
                          <div className="flex items-center gap-1.5">
                            <div className="flex items-center gap-1">
                              <label className="text-[10px] font-semibold uppercase tracking-wide text-text-muted">Tone:</label>
                              <select
                                value={coverLetterTone}
                                onChange={(e) => setCoverLetterTone(e.target.value as typeof coverLetterTone)}
                                disabled={generatingLetter}
                                className="rounded-md border border-border bg-surface px-1.5 py-0.5 text-[10px] text-text-primary focus:outline-none focus:ring-1 focus:ring-accent disabled:opacity-50"
                              >
                                <option value="professional">Professional</option>
                                <option value="conversational">Conversational</option>
                                <option value="enthusiastic">Enthusiastic</option>
                                <option value="concise">Concise</option>
                              </select>
                            </div>
                            {editingCoverLetter ? (
                              <>
                                <button
                                  onClick={handleCancelEditCoverLetter}
                                  disabled={savingCoverLetter}
                                  className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[10px] font-medium text-text-secondary hover:border-accent/30 hover:text-accent hover:bg-accent-light/30 transition-colors disabled:opacity-50"
                                >
                                  <X className="h-3 w-3" />
                                  Cancel
                                </button>
                                <button
                                  onClick={handleSaveCoverLetter}
                                  disabled={savingCoverLetter || editingCoverLetterText.trim().length === 0}
                                  className="inline-flex items-center gap-1 rounded-md bg-gradient-to-br from-accent to-accent-dark px-2 py-1 text-[10px] font-medium text-accent-foreground shadow-[0_2px_6px_rgba(124,92,252,0.2)] disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                  {savingCoverLetter ? (
                                    <Loader2 className="h-3 w-3 animate-spin" />
                                  ) : (
                                    <Save className="h-3 w-3" />
                                  )}
                                  {savingCoverLetter ? "Saving..." : "Save"}
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={handleStartEditCoverLetter}
                                  className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[10px] font-medium text-text-secondary hover:border-accent/30 hover:text-accent hover:bg-accent-light/30 transition-colors"
                                >
                                  <Pencil className="h-3 w-3" />
                                  Edit
                                </button>
                                <button
                                  onClick={handleDownloadCoverLetter}
                                  disabled={downloadingCoverLetter}
                                  className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[10px] font-medium text-text-secondary hover:border-accent/30 hover:text-accent hover:bg-accent-light/30 transition-colors disabled:opacity-50"
                                >
                                  {downloadingCoverLetter ? (
                                    <Loader2 className="h-3 w-3 animate-spin" />
                                  ) : (
                                    <Download className="h-3 w-3" />
                                  )}
                                  {downloadingCoverLetter ? "Downloading..." : "PDF"}
                                </button>
                                <button
                                  onClick={handleGenerateCoverLetter}
                                  disabled={generatingLetter}
                                  className="inline-flex items-center gap-1 rounded-md bg-gradient-to-br from-accent to-accent-dark px-2 py-1 text-[10px] font-medium text-accent-foreground shadow-[0_2px_6px_rgba(124,92,252,0.2)] disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                  {generatingLetter ? (
                                    <Loader2 className="h-3 w-3 animate-spin" />
                                  ) : (
                                    <RefreshCw className="h-3 w-3" />
                                  )}
                                  {generatingLetter ? "Regenerating..." : "Regenerate"}
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                        {editingCoverLetter ? (
                          <textarea
                            ref={coverLetterTextareaRef}
                            value={editingCoverLetterText}
                            onChange={(e) => {
                              setEditingCoverLetterText(e.target.value);
                              e.target.style.height = "auto";
                              e.target.style.height = `${e.target.scrollHeight}px`;
                            }}
                            className="min-h-[300px] w-full resize-y rounded-xl border border-border bg-surface-secondary p-4 text-sm leading-7 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent/50"
                            placeholder="Edit your cover letter..."
                            disabled={savingCoverLetter}
                          />
                        ) : (
                          <div className="rounded-xl border border-border bg-surface-secondary p-5 text-sm leading-7 whitespace-pre-wrap">
                            {selectedApp.cover_letter}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center py-12 text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-secondary">
                          <FileText className="h-6 w-6 text-text-muted" />
                        </div>
                        <p className="mt-4 text-sm font-medium text-text-primary">No cover letter yet</p>
                        <p className="mt-1.5 text-xs text-text-muted">Generate a tailored cover letter based on your profile and this job.</p>
                        <div className="mt-4 flex items-center gap-2">
                          <label className="text-xs font-medium text-text-secondary">Tone:</label>
                          <select
                            value={coverLetterTone}
                            onChange={(e) => setCoverLetterTone(e.target.value as typeof coverLetterTone)}
                            disabled={generatingLetter}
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
                          onClick={handleGenerateCoverLetter}
                          disabled={generatingLetter}
                          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground disabled:opacity-60"
                        >
                          {generatingLetter ? (
                            <><Loader2 className="h-4 w-4 animate-spin" /> Generating...</>
                          ) : (
                            <><FileText className="h-4 w-4" /> Generate Cover Letter</>
                          )}
                        </motion.button>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* Timeline Tab */}
                {modalTab === "timeline" && (
                  <motion.div
                    key="timeline"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <label className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-text-secondary">
                      <Clock className="h-3 w-3" />
                      Activity Timeline
                    </label>
                    {loadingEvents ? (
                      <div className="flex items-center justify-center py-8">
                        <Loader2 className="h-5 w-5 animate-spin text-text-muted" />
                      </div>
                    ) : events.length === 0 ? (
                      <div className="rounded-xl border border-dashed border-border bg-surface-secondary/50 p-8 text-center">
                        <Clock className="mx-auto h-8 w-8 text-text-muted" />
                        <p className="mt-3 text-sm text-text-secondary">No events recorded yet.</p>
                        <p className="mt-1 text-xs text-text-muted">Status changes will appear here as a timeline.</p>
                      </div>
                    ) : (
                      <div className="relative space-y-0">
                        {events.map((event, i) => (
                          <motion.div
                            key={event.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="flex gap-4 pb-6 last:pb-0"
                          >
                            <div className="flex flex-col items-center self-stretch">
                              <div className="mt-1.5 h-3 w-3 flex-shrink-0 rounded-full border-2 border-accent bg-surface" />
                              {i < events.length - 1 && (
                                <div className="w-0.5 flex-1 rounded-full bg-border" />
                              )}
                            </div>
                            <div className="min-w-0 flex-1 pb-1">
                              <p className="text-sm font-medium text-text-primary capitalize">
                                {event.event_type === "status_change"
                                  ? `Status changed to ${(event.event_data as Record<string, unknown> | null)?.new_status ?? "unknown"}`
                                  : event.event_type.replace(/_/g, " ")}
                              </p>
                              <p className="mt-0.5 text-xs text-text-muted">
                                {new Date(event.created_at).toLocaleDateString("en-US", {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Job Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { setShowAddModal(false); setJobSearch(""); }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-border bg-surface p-6 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-text-primary">Add from Saved Jobs</h2>
                <button
                  onClick={() => { setShowAddModal(false); setJobSearch(""); }}
                  className="rounded-lg p-2 text-text-secondary hover:bg-surface-secondary"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                <input
                  type="text"
                  placeholder="Search your saved jobs..."
                  value={jobSearch}
                  onChange={(e) => setJobSearch(e.target.value)}
                  className="w-full rounded-lg border border-border bg-surface py-2 pl-9 pr-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              {isLoadingJobs ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-6 w-6 animate-spin text-text-muted" />
                </div>
              ) : filteredAvailableJobs.length === 0 ? (
                <div className="py-12 text-center">
                  <Briefcase className="mx-auto h-8 w-8 text-text-muted" />
                  <p className="mt-3 text-sm text-text-secondary">
                    {jobSearch
                      ? "No jobs match your search"
                      : "No unapplied jobs found. Search for jobs on the Find Jobs page first."}
                  </p>
                </div>
              ) : (
                <div className="max-h-80 space-y-2 overflow-y-auto">
                  <AnimatePresence>
                    {filteredAvailableJobs.map((job, i) => (
                      <motion.div
                        key={job.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.03 }}
                        className={`flex items-center justify-between rounded-xl border border-border p-4 transition-colors ${
                          addingJobId === job.id
                            ? "opacity-50"
                            : "hover:bg-surface-secondary cursor-pointer"
                        }`}
                        onClick={() => {
                          if (addingJobId !== job.id) {
                            handleAddJob(job.id);
                          }
                        }}
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-text-primary">
                            {job.title || "Unknown Position"}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-text-secondary">
                            {job.company || "Unknown Company"}
                            {job.location ? ` · ${job.location}` : ""}
                          </p>
                        </div>
                        <div className="ml-3 flex items-center gap-3">
                          {job.match_score != null && (
                            <span className="text-xs font-medium text-text-muted">
                              {job.match_score}%
                            </span>
                          )}
                          {addingJobId === job.id ? (
                            <Loader2 className="h-4 w-4 animate-spin text-accent" />
                          ) : (
                            <Plus className="h-4 w-4 text-text-muted" />
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}