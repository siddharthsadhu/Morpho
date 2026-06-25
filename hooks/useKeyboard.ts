"use client";

import { useEffect } from "react";

export function useKeyboard(key: string, callback: () => void, deps: unknown[] = []) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === key && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const target = e.target as HTMLElement;
        if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.getAttribute("contenteditable")) {
          return;
        }
        e.preventDefault();
        callback();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [key, callback, ...deps]);
}

export function useKeyboardShortcut(shortcut: { key: string; ctrl?: boolean; meta?: boolean }, callback: () => void, deps: unknown[] = []) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const ctrlOrMeta = shortcut.ctrl ? e.ctrlKey : shortcut.meta ? e.metaKey : true;
      if (e.key === shortcut.key && ctrlOrMeta) {
        e.preventDefault();
        callback();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [shortcut.key, shortcut.ctrl, shortcut.meta, callback, ...deps]);
}
