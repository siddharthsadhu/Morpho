import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { CommandPalette } from "@/components/ui/CommandPalette";

// cmdk uses scrollIntoView internally
Element.prototype.scrollIntoView = vi.fn() as unknown as typeof Element.prototype.scrollIntoView;

describe("CommandPalette", () => {
  it("is hidden by default", () => {
    render(<CommandPalette />);
    expect(screen.queryByPlaceholderText("Search pages and actions...")).not.toBeInTheDocument();
  });

  it("opens on Cmd+K keyboard shortcut", () => {
    render(<CommandPalette />);
    fireEvent.keyDown(window, { metaKey: true, key: "k" });
    expect(screen.getByPlaceholderText("Search pages and actions...")).toBeInTheDocument();
  });

  it("opens on Ctrl+K keyboard shortcut", () => {
    render(<CommandPalette />);
    fireEvent.keyDown(window, { ctrlKey: true, key: "k" });
    expect(screen.getByPlaceholderText("Search pages and actions...")).toBeInTheDocument();
  });

  it("shows all navigation items when open", () => {
    render(<CommandPalette />);
    fireEvent.keyDown(window, { metaKey: true, key: "k" });
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Find Jobs")).toBeInTheDocument();
    expect(screen.getByText("Applications")).toBeInTheDocument();
    expect(screen.getByText("Profile")).toBeInTheDocument();
  });

  it("shows action items when open", () => {
    render(<CommandPalette />);
    fireEvent.keyDown(window, { metaKey: true, key: "k" });
    expect(screen.getByText(/Light Mode|Dark Mode/)).toBeInTheDocument();
    expect(screen.getByText("Sign Out")).toBeInTheDocument();
  });

  it("toggles open state on successive Cmd+K presses", () => {
    render(<CommandPalette />);

    // First press should open
    fireEvent.keyDown(window, { metaKey: true, key: "k" });
    expect(screen.getByPlaceholderText("Search pages and actions...")).toBeInTheDocument();

    // Second press should close
    fireEvent.keyDown(window, { metaKey: true, key: "k" });
    expect(screen.queryByPlaceholderText("Search pages and actions...")).not.toBeInTheDocument();
  });
});
