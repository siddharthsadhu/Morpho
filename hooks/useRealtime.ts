"use client";

import { useEffect, useRef } from "react";

type Callbacks = {
  onNewData?: () => void;
};

/**
 * Polls the given API endpoint at a regular interval.
 * Used for live-updating dashboard data without full page reloads.
 * Falls back to polling instead of WebSocket since InsForge Realtime
 * uses a different client API than the browser client singleton.
 */
export function usePolling(
  endpoint: string,
  intervalMs: number,
  callbacks: Callbacks,
) {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const poll = async () => {
      try {
        const res = await fetch(endpoint);
        const json = await res.json();
        if (json.success) {
          callbacks.onNewData?.();
        }
      } catch {
        // Silently ignore polling errors
      }
    };

    intervalRef.current = setInterval(poll, intervalMs);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [endpoint, intervalMs, callbacks]);
}
