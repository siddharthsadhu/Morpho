import { describe, it, expect } from "vitest";
import { toast, ToastProvider } from "@/components/ui/Toast";

describe("Toast", () => {
  it("exports ToastProvider component", () => {
    expect(ToastProvider).toBeDefined();
    expect(typeof ToastProvider).toBe("function");
  });

  it("exports toast function/object", () => {
    expect(toast).toBeDefined();
  });

  it("toast has expected methods", () => {
    // toast from sonner is a function with methods attached
    expect(typeof toast).toBe("function");
    expect(typeof toast.success).toBe("function");
    expect(typeof toast.error).toBe("function");
    expect(typeof toast.info).toBe("function");
    expect(typeof toast.warning).toBe("function");
  });
});
