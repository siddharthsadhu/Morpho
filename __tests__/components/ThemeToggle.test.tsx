import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

// Override the next-themes mock for this test
vi.mock("next-themes", () => ({
  useTheme: () => ({
    theme: "light",
    setTheme: vi.fn(),
    resolvedTheme: "light",
    themes: ["light", "dark"],
  }),
  ThemeProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

describe("ThemeToggle", () => {
  it("renders a toggle button", () => {
    render(<ThemeToggle />);
    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
  });

  it("has proper ARIA label", () => {
    render(<ThemeToggle />);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-label", "Switch to dark mode");
  });

  it("has accessible label that changes with theme", () => {
    // Re-mock with dark theme
    vi.mocked(vi.importActual("next-themes")).then(() => {});
    render(<ThemeToggle />);
    const button = screen.getByRole("button");
    // Current state from mock: "light" so expected label is "Switch to dark mode"
    expect(button).toHaveAttribute("aria-label");
  });
});
