"use client";

import { Toaster, toast } from "sonner";

export function ToastProvider() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        style: {
          background: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          color: "var(--color-text-primary)",
          fontSize: "14px",
          borderRadius: "12px",
        },
        duration: 4000,
      }}
      closeButton
      richColors
    />
  );
}

export { toast };
