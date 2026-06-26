import { create } from "zustand";
import { persist } from "zustand/middleware";

export type User = {
  id: string;
  email?: string;
};

export type Profile = {
  full_name: string | null;
  current_title: string | null;
  skills: string[];
  experience_level: string | null;
  is_complete: boolean;
};

export type AppNotification = {
  id: string;
  type: "success" | "error" | "info";
  title: string;
  message?: string;
};

type AppState = {
  // User
  user: User | null;
  setUser: (user: User | null) => void;

  // Profile
  profile: Profile | null;
  setProfile: (profile: Profile | null) => void;
  updateProfile: (updates: Partial<Profile>) => void;

  // UI
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;

  // Notifications (in-app toasts)
  toasts: AppNotification[];
  addToast: (toast: Omit<AppNotification, "id">) => void;
  removeToast: (id: string) => void;

  // Search history
  searchHistory: Array<{ query: string; timestamp: number }>;
  addSearch: (query: string) => void;
  clearSearchHistory: () => void;

  // Jobs cache freshness
  lastJobRefresh: number | null;
  setLastJobRefresh: (timestamp: number) => void;
};

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      // User
      user: null,
      setUser: (user) => set({ user }),

      // Profile
      profile: null,
      setProfile: (profile) => set({ profile }),
      updateProfile: (updates) =>
        set((state) => ({
          profile: state.profile ? { ...state.profile, ...updates } : null,
        })),

      // UI
      sidebarOpen: false,
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),

      // Notifications
      toasts: [],
      addToast: (toast) =>
        set((state) => ({
          toasts: [...state.toasts, { ...toast, id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `toast-${Date.now()}-${Math.random().toString(36).slice(2, 9)}` }],
        })),
      removeToast: (id) =>
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        })),

      // Search history (keep last 10)
      searchHistory: [],
      addSearch: (query) =>
        set((state) => {
          const filtered = state.searchHistory.filter(
            (s) => s.query.toLowerCase() !== query.toLowerCase(),
          );
          return {
            searchHistory: [
              { query, timestamp: Date.now() },
              ...filtered,
            ].slice(0, 10),
          };
        }),
      clearSearchHistory: () => set({ searchHistory: [] }),

      // Jobs cache
      lastJobRefresh: null,
      setLastJobRefresh: (timestamp) => set({ lastJobRefresh: timestamp }),
    }),
    {
      name: "morpho-store",
      partialize: (state) => ({
        searchHistory: state.searchHistory,
        sidebarOpen: state.sidebarOpen,
        lastJobRefresh: state.lastJobRefresh,
      }),
    },
  ),
);
