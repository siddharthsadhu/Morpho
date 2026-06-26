"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Bell, CheckCheck, X, Calendar, Search, Briefcase, TrendingUp, Info } from "lucide-react";
import Link from "next/link";

type Notification = {
  id: string;
  type: string;
  title: string;
  message: string | null;
  link: string | null;
  is_read: boolean;
  created_at: string;
};

const NOTIFICATION_ICONS: Record<string, typeof Bell> = {
  job_found: Search,
  company_researched: Briefcase,
  application_update: TrendingUp,
  info: Info,
};

export function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const fetchNotifications = useCallback(async () => {
    try {
      const res = await fetch("/api/notifications");
      const json = await res.json();
      if (json.success) {
        setNotifications(json.data);
        setUnreadCount(json.unreadCount);
      }
    } catch (error) {
      console.error("Failed to fetch notifications:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    
    const load = async () => {
      await fetchNotifications();
    };
    
    load();
    const interval = setInterval(() => {
      if (!cancelled) load();
    }, 30000);
    
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [fetchNotifications]);

  const markAllRead = async () => {
    try {
      await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ markAllRead: true }),
      });
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
      setUnreadCount(0);
    } catch (error) {
      console.error("Failed to mark all read:", error);
    }
  };



  const dismissNotification = async (id: string) => {
    try {
      const res = await fetch(`/api/notifications?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (json.success) {
        setNotifications((prev) => {
          const dismissed = prev.find((n) => n.id === id);
          if (dismissed && !dismissed.is_read) {
            setUnreadCount((c) => Math.max(0, c - 1));
          }
          return prev.filter((n) => n.id !== id);
        });
      }
    } catch (error) {
      console.error("Failed to dismiss notification:", error);
    }
  };

  const timeAgo = (date: string) => {
    // eslint-disable-next-line react-hooks/purity
    const now = Date.now();
    const seconds = Math.floor((now - new Date(date).getTime()) / 1000);
    if (seconds < 60) return "just now";
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="relative flex h-9 w-9 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-surface-secondary hover:text-text-primary"
        aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ""}`}
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-error px-1 text-[10px] font-bold text-error-foreground"
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </motion.span>
        )}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-xl border border-border bg-surface shadow-xl sm:w-96"
            >
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <h3 className="text-sm font-semibold text-text-primary">Notifications</h3>
                {unreadCount > 0 && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={markAllRead}
                    className="flex items-center gap-1 text-xs font-medium text-accent hover:text-accent-dark"
                  >
                    <CheckCheck className="h-3 w-3" />
                    Mark all read
                  </motion.button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto">
                {isLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-border border-t-accent" />
                  </div>
                ) : notifications.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-10 text-center">
                    <Bell className="mb-2 h-6 w-6 text-text-muted" />
                    <p className="text-sm font-medium text-text-secondary">No notifications yet</p>
                    <p className="mt-1 text-xs text-text-muted">Start searching jobs to see updates here.</p>
                  </div>
                ) : (
                  notifications.map((notification, index) => {
                    const Icon = NOTIFICATION_ICONS[notification.type] ?? Info;
                    return (
                      <motion.div
                        key={notification.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.03 }}
                        className={`flex items-start gap-3 border-b border-border px-4 py-3 transition-colors ${
                          notification.is_read ? "opacity-60" : "bg-accent-muted/30"
                        }`}
                      >
                        <div className={`mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg ${
                          notification.type === "job_found" ? "bg-success-lightest text-success" :
                          notification.type === "company_researched" ? "bg-info-lightest text-info" :
                          "bg-accent-muted text-accent"
                        }`}>
                          <Icon className="h-3.5 w-3.5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className={`text-sm ${notification.is_read ? "font-normal" : "font-medium"} text-text-primary`}>
                              {notification.title}
                            </p>
                            <button
                              onClick={() => dismissNotification(notification.id)}
                              className="flex-shrink-0 rounded p-0.5 text-text-muted hover:text-text-primary"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                          {notification.message && (
                            <p className="mt-0.5 text-xs text-text-secondary">{notification.message}</p>
                          )}
                          <div className="mt-1 flex items-center gap-2">
                            <span className="text-[10px] text-text-muted">
                              <Calendar className="mr-0.5 inline h-2.5 w-2.5" />
                              {timeAgo(notification.created_at)}
                            </span>
                            {notification.link && (
                              <Link href={notification.link} className="text-[10px] font-medium text-accent hover:underline">
                                View
                              </Link>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
