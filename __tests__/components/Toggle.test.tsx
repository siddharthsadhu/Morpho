import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Toggle } from "@/components/ui/Toggle";

describe("Toggle", () => {
  it("renders in off state by default", () => {
    render(<Toggle enabled={false} onToggle={vi.fn()} />);
    const toggle = screen.getByRole("switch");
    expect(toggle).toBeInTheDocument();
    expect(toggle).toHaveAttribute("aria-checked", "false");
  });

  it("renders in on state when enabled", () => {
    render(<Toggle enabled={true} onToggle={vi.fn()} />);
    const toggle = screen.getByRole("switch");
    expect(toggle).toHaveAttribute("aria-checked", "true");
  });

  it("calls onToggle when clicked", () => {
    const handleToggle = vi.fn();
    render(<Toggle enabled={false} onToggle={handleToggle} />);
    fireEvent.click(screen.getByRole("switch"));
    expect(handleToggle).toHaveBeenCalledTimes(1);
  });

  it("toggles on multiple clicks", () => {
    const handleToggle = vi.fn();
    render(<Toggle enabled={false} onToggle={handleToggle} />);
    fireEvent.click(screen.getByRole("switch"));
    fireEvent.click(screen.getByRole("switch"));
    expect(handleToggle).toHaveBeenCalledTimes(2);
  });

  it("responds to keyboard Enter key", () => {
    const handleToggle = vi.fn();
    render(<Toggle enabled={false} onToggle={handleToggle} />);
    const toggle = screen.getByRole("switch");
    fireEvent.keyDown(toggle, { key: "Enter" });
    expect(handleToggle).toHaveBeenCalledTimes(1);
  });

  it("responds to keyboard Space key", () => {
    const handleToggle = vi.fn();
    render(<Toggle enabled={false} onToggle={handleToggle} />);
    const toggle = screen.getByRole("switch");
    fireEvent.keyDown(toggle, { key: " " });
    expect(handleToggle).toHaveBeenCalledTimes(1);
  });

  it("renders label when provided", () => {
    render(<Toggle enabled={false} onToggle={vi.fn()} label="Dark Mode" />);
    expect(screen.getByText("Dark Mode")).toBeInTheDocument();
  });

  it("has proper ARIA role", () => {
    render(<Toggle enabled={false} onToggle={vi.fn()} />);
    expect(screen.getByRole("switch")).toBeInTheDocument();
  });

  it("connects label via htmlFor/id", () => {
    render(
      <Toggle enabled={false} onToggle={vi.fn()} label="Test" id="test-toggle" />,
    );
    const label = screen.getByText("Test");
    expect(label.closest("label")).toHaveAttribute("for", "test-toggle");
  });
});
