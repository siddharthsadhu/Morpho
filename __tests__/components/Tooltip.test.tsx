import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Tooltip } from "@/components/ui/Tooltip";

describe("Tooltip", () => {
  it("does not show tooltip text by default", () => {
    render(
      <Tooltip text="Helpful info">
        <button>Hover me</button>
      </Tooltip>,
    );
    expect(screen.getByText("Hover me")).toBeInTheDocument();
    // Tooltip should not be visible initially
    expect(screen.queryByText("Helpful info")).not.toBeInTheDocument();
  });

  it("shows tooltip text on mouse enter", () => {
    render(
      <Tooltip text="Helpful info">
        <button>Hover me</button>
      </Tooltip>,
    );
    const container = screen.getByText("Hover me").parentElement;
    expect(container).toBeInTheDocument();
    fireEvent.mouseEnter(container!);
    expect(screen.getByText("Helpful info")).toBeInTheDocument();
  });

  it("hides tooltip text on mouse leave", () => {
    render(
      <Tooltip text="Helpful info">
        <button>Hover me</button>
      </Tooltip>,
    );
    const container = screen.getByText("Hover me").parentElement!;
    fireEvent.mouseEnter(container);
    expect(screen.getByText("Helpful info")).toBeInTheDocument();
    fireEvent.mouseLeave(container);
    expect(screen.queryByText("Helpful info")).not.toBeInTheDocument();
  });

  it("has role tooltip for accessibility", () => {
    render(
      <Tooltip text="Accessible tip">
        <button>Hover</button>
      </Tooltip>,
    );
    const container = screen.getByText("Hover").parentElement!;
    fireEvent.mouseEnter(container);
    const tooltip = screen.getByRole("tooltip");
    expect(tooltip).toBeInTheDocument();
  });
});
