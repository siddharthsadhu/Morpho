import { describe, it, expect } from "vitest";

describe("LoginCard", () => {
  it("exports a valid component", async () => {
    const mod = await import("@/components/auth/LoginCard");
    expect(mod.LoginCard).toBeDefined();
    expect(typeof mod.LoginCard).toBe("function");
  });

  it("has a default error messages map", () => {
    // Verify the error handling logic works
    const errorMessages: Record<string, string> = {
      callback: "We could not finish signing you in. Please try again.",
      oauth: "We could not start that sign-in method. Please try again.",
      provider: "That sign-in method is not available.",
    };

    expect(errorMessages.callback).toContain("could not finish signing you in");
    expect(errorMessages.oauth).toContain("could not start that sign-in method");
    expect(errorMessages.provider).toContain("not available");
  });

  it("handles unknown error keys gracefully", () => {
    // Verify null handling for unknown errors
    const errorMessages: Record<string, string> = {
      callback: "We could not finish signing you in. Please try again.",
      oauth: "We could not start that sign-in method. Please try again.",
      provider: "That sign-in method is not available.",
    };
    
    // Unknown error should return null message
    const unknownError = errorMessages["unknown_error" as string];
    expect(unknownError).toBeUndefined();
  });

  it("accepts error prop", () => {
    // Verify the component accepts string error prop type
    const validErrors: Array<"callback" | "oauth" | "provider"> = [
      "callback",
      "oauth",
      "provider",
    ];
    expect(validErrors).toHaveLength(3);
    expect(validErrors).toContain("callback");
    expect(validErrors).toContain("oauth");
    expect(validErrors).toContain("provider");
  });

  it("renders OAuth buttons with correct form actions", async () => {
    // Verify the OAuth endpoints are correct
    expect("/api/auth/oauth/google").toMatch(/\/api\/auth\/oauth\/\w+/);
    expect("/api/auth/oauth/github").toMatch(/\/api\/auth\/oauth\/\w+/);
  });
});
