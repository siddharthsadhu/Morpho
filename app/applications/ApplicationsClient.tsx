"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Search, Filter, MoreVertical, Trash2, Edit2, ExternalLink, FileText, Calendar, Building2, Briefcase, TrendingUp } from "lucide-react";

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

const STATUS_CONFIG = {
  applied: { label: "Applied", color: "bg-blue-100 text-blue-700 border-blue-200", icon: Calendar },
  interview: { label: "Interview", color: "bg-yellow-100 text-yellow-700 border-yellow-200", icon: TrendingUp },
  offer: { label: "Offer", color: "bg-green-100 text-green-700 border-green-200", icon: Briefcase },
  rejected: { label: "Rejected", color: "bg-red-100 text-red-700 border-red-200", icon: Building2 },
};

export function ApplicationsClient({ initialApplications }: { initialApplications: Application[] }) {
  const [applications, setApplications] = useState<Application[]>(initialApplications);
  const [filteredApps, setFilteredApps] = useState<Application[]>(initialApplications);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Filter applications
  useEffect(() => {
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
    
    setFilteredApps(filtered);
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
    if (!confirm("Are you sure you want to delete this application?")) return;
    
    try {
      const res = await fetch(`/api/applications/${appId}`, {
        method: "DELETE",
      });
      
      if (res.ok) {
        setApplications(prev => prev.filter(app => app.id !== appId));
        setSelectedApp(null);
      }
    } catch (error) {
      console.error("Failed to delete application:", error);
    }
  };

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
          { label: "Total", value: stats.total, color: "bg-accent-light" },
          { label: "Applied", value: stats.applied, color: "bg-blue-100" },
          { label: "Interview", value: stats.interview, color: "bg-yellow-100" },
          { label: "Offer", value: stats.offer, color: "bg-green-100" },
          { label: "Rejected", value: stats.rejected, color: "bg-red-100" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`rounded-xl border border-border bg-surface p-4 ${stat.color}`}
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
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground"
          >
            <Plus className="h-4 w-4" />
            Add
          </motion.button>
        </div>
      </div>

      {/* Applications List */}
      {filteredApps.length === 0 ? (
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
                        <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusConfig.color}`}>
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
                        onClick={() => setSelectedApp(app)}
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

      {/* Application Detail Modal */}
      <AnimatePresence>
        {selectedApp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedApp(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl border border-border bg-surface p-6 shadow-2xl"
            >
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-text-primary">
                    {selectedApp.job?.title || "Application"}
                  </h2>
                  <p className="mt-1 text-sm text-text-secondary">
                    {selectedApp.job?.company || "Unknown Company"}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedApp(null)}
                  className="rounded-lg p-2 text-text-secondary hover:bg-surface-secondary"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-text-secondary">Status</label>
                  <select
                    value={selectedApp.status}
                    onChange={(e) => {
                      handleStatusChange(selectedApp.id, e.target.value as Application["status"]);
                      setSelectedApp({ ...selectedApp, status: e.target.value as Application["status"] });
                    }}
                    className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
                  >
                    <option value="applied">Applied</option>
                    <option value="interview">Interview</option>
                    <option value="offer">Offer</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
                
                <div>
                  <label className="mb-1 block text-xs font-medium text-text-secondary">Notes</label>
                  <textarea
                    value={selectedApp.notes || ""}
                    onChange={(e) => setSelectedApp({ ...selectedApp, notes: e.target.value })}
                    placeholder="Add notes about this application..."
                    rows={4}
                    className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
                
                {selectedApp.cover_letter && (
                  <div>
                    <label className="mb-1 block text-xs font-medium text-text-secondary">Cover Letter</label>
                    <div className="rounded-lg border border-border bg-surface-secondary p-3 text-sm">
                      {selectedApp.cover_letter}
                    </div>
                  </div>
                )}
                
                <div className="flex gap-2 pt-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      // Save notes
                      fetch(`/api/applications/${selectedApp.id}`, {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ notes: selectedApp.notes }),
                      });
                    }}
                    className="flex-1 rounded-lg bg-accent py-2 text-sm font-medium text-accent-foreground"
                  >
                    Save Changes
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleDelete(selectedApp.id)}
                    className="rounded-lg border border-error bg-error/10 px-4 py-2 text-sm font-medium text-error"
                  >
                    <Trash2 className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}