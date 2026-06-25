"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Home,
  Briefcase,
  User,
  FileText,
  Sun,
  Moon,
  LogOut,
  Command as CommandIcon,
} from "lucide-react";
import { useTheme } from "next-themes";

const searchItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: Home,
    href: "/dashboard",
    keywords: "home overview stats",
  },
  {
    id: "find-jobs",
    label: "Find Jobs",
    icon: Search,
    href: "/find-jobs",
    keywords: "search roles positions hiring",
  },
  {
    id: "applications",
    label: "Applications",
    icon: FileText,
    href: "/applications",
    keywords: "track status applied",
  },
  {
    id: "profile",
    label: "Profile",
    icon: User,
    href: "/profile",
    keywords: "settings account resume",
  },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  const toggleOpen = useCallback(() => setOpen((prev) => !prev), []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        toggleOpen();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [toggleOpen]);

  const runAction = useCallback(
    (item: (typeof searchItems)[0]) => {
      setOpen(false);
      router.push(item.href);
    },
    [router],
  );

  return (
    <>
      {/* Hidden trigger hint */}
      <button
        onClick={toggleOpen}
        className="hidden"
        aria-label="Open command palette"
      />

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed inset-0 z-[9999] bg-overlay/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -20 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="fixed left-1/2 top-24 z-[9999] w-full max-w-xl -translate-x-1/2"
            >
              <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl">
                <Command
                  label="Command palette"
                  className="[&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-text-muted [&_[cmdk-input]]:w-full [&_[cmdk-input]]:border-0 [&_[cmdk-input]]:bg-transparent [&_[cmdk-input]]:px-4 [&_[cmdk-input]]:py-3 [&_[cmdk-input]]:text-sm [&_[cmdk-input]]:text-text-primary [&_[cmdk-input]]:placeholder:text-text-muted [&_[cmdk-input]]:focus:outline-none [&_[cmdk-item]]:flex [&_[cmdk-item]]:cursor-pointer [&_[cmdk-item]]:items-center [&_[cmdk-item]]:gap-2 [&_[cmdk-item]]:px-4 [&_[cmdk-item]]:py-2.5 [&_[cmdk-item]]:text-sm [&_[cmdk-item]]:text-text-primary [&_[cmdk-item]]:aria-selected:bg-surface-secondary [&_[cmdk-empty]]:px-4 [&_[cmdk-empty]]:py-8 [&_[cmdk-empty]]:text-center [&_[cmdk-empty]]:text-sm [&_[cmdk-empty]]:text-text-muted"
                >
                  <div className="flex items-center border-b border-border px-3">
                    <Search className="h-4 w-4 text-text-muted" />
                    <Command.Input
                      placeholder="Search pages and actions..."
                      className="flex-1"
                    />
                    <kbd className="hidden rounded-md border border-border bg-surface-secondary px-1.5 py-0.5 text-xs text-text-muted sm:inline-flex">
                      <CommandIcon className="mr-0.5 h-3 w-3" />
                      K
                    </kbd>
                  </div>

                  <Command.List className="max-h-72 overflow-y-auto py-2">
                    <Command.Empty>
                      No results found for this search.
                    </Command.Empty>

                    <Command.Group heading="Navigation">
                      {searchItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Command.Item
                            key={item.id}
                            value={`${item.label} ${item.keywords}`}
                            onSelect={() => runAction(item)}
                          >
                            <Icon className="h-4 w-4 text-text-muted" />
                            {item.label}
                          </Command.Item>
                        );
                      })}
                    </Command.Group>

                    <Command.Group heading="Actions">
                      <Command.Item
                        value={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                        onSelect={() => {
                          setTheme(theme === "dark" ? "light" : "dark");
                          setOpen(false);
                        }}
                      >
                        {theme === "dark" ? (
                          <Sun className="h-4 w-4 text-text-muted" />
                        ) : (
                          <Moon className="h-4 w-4 text-text-muted" />
                        )}
                        {theme === "dark" ? "Light Mode" : "Dark Mode"}
                      </Command.Item>
                      <Command.Item
                        value="Sign out"
                        onSelect={() => {
                          setOpen(false);
                          window.location.href = "/api/auth/logout";
                        }}
                      >
                        <LogOut className="h-4 w-4 text-text-muted" />
                        Sign Out
                      </Command.Item>
                    </Command.Group>
                  </Command.List>
                </Command>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
