"use client";

import { motion, AnimatePresence } from "motion/react";
import type { ComponentType } from "react";

export type Tab = {
  id: string;
  label: string;
  icon?: ComponentType<{ className?: string }>;
  count?: number;
};

type TabBarProps = {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  className?: string;
};

export function TabBar({ tabs, activeTab, onTabChange, className = "" }: TabBarProps) {
  return (
    <div className={`flex gap-1 rounded-xl bg-surface-secondary/70 p-1 shadow-inner ${className}`}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const Icon = tab.icon;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`relative flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
              isActive
                ? "text-accent"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="active-tab"
                className="absolute inset-0 rounded-lg bg-surface shadow-sm ring-1 ring-border/40"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              {Icon && <Icon className="h-4 w-4" />}
              {tab.label}
              {tab.count !== undefined && (
                <span className={`rounded-full bg-accent/10 px-1.5 py-0.5 text-[10px] font-semibold ${
                  isActive ? "text-accent" : "text-text-muted"
                }`}>
                  {tab.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}

type TabPanelProps = {
  id: string;
  activeTab: string;
  children: React.ReactNode;
  className?: string;
};

export function TabPanel({ id, activeTab, children, className = "" }: TabPanelProps) {
  return (
    <AnimatePresence mode="wait">
      {activeTab === id && (
        <motion.div
          key={id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className={className}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
