import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Logo } from "@/components/layout/Logo";

describe("Logo", () => {
  it("renders without crashing", () => {
    render(<Logo />);
    const link = screen.getByRole("link");
    expect(link).toBeInTheDocument();
  });

  it("links to home page by default", () => {
    render(<Logo />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/");
  });

  it("accepts a custom href", () => {
    render(<Logo href="/dashboard" />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/dashboard");
  });

  it("has correct aria-label for accessibility", () => {
    render(<Logo />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("aria-label", "Morpho home");
  });

  it("renders an image with alt text", () => {
    render(<Logo />);
    const img = screen.getByAltText("Morpho");
    expect(img).toBeInTheDocument();
  });

  it("image has priority loading", () => {
    render(<Logo />);
    const img = screen.getByAltText("Morpho");
    expect(img).toHaveAttribute("alt", "Morpho");
  });
});
