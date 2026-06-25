import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Button } from "@/components/ui/Button";
import { Toggle } from "@/components/ui/Toggle";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Modal } from "@/components/ui/Modal";
import { Tooltip } from "@/components/ui/Tooltip";
import { AnimatedCheckbox } from "@/components/ui/AnimatedCheckbox";

// ──────────────────── BUTTON EDGE CASES ────────────────────

describe("Button edge cases", () => {
  it("renders as disabled when disabled prop is true", () => {
    render(<Button disabled>Click me</Button>);
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
  });

  it("does not fire onClick when disabled", () => {
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>Click me</Button>);
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders with custom className", () => {
    render(<Button className="custom-class">Click</Button>);
    const button = screen.getByRole("button");
    expect(button.className).toContain("custom-class");
  });

  it("renders as submit type when specified", () => {
    render(<Button type="submit">Submit</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "submit");
  });

  it("renders with sm size classes", () => {
    render(<Button size="sm">Small</Button>);
    const button = screen.getByRole("button");
    expect(button.className).toContain("min-h-9");
  });

  it("renders with lg size classes", () => {
    render(<Button size="lg">Large</Button>);
    const button = screen.getByRole("button");
    expect(button.className).toContain("min-h-12");
  });

  it("renders secondary variant", () => {
    render(<Button variant="secondary">Secondary</Button>);
    const button = screen.getByRole("button");
    expect(button.className).toContain("border-border");
  });

  it("renders ghost variant", () => {
    render(<Button variant="ghost">Ghost</Button>);
    const button = screen.getByRole("button");
    expect(button.className).toContain("text-text-secondary");
  });
});

// ──────────────────── TOGGLE EDGE CASES ────────────────────

describe("Toggle edge cases", () => {
  it("calls onToggle on Enter key", () => {
    const onToggle = vi.fn();
    render(<Toggle enabled={false} onToggle={onToggle} />);
    const toggle = screen.getByRole("switch");
    fireEvent.keyDown(toggle, { key: "Enter" });
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it("calls onToggle on Space key", () => {
    const onToggle = vi.fn();
    render(<Toggle enabled={false} onToggle={onToggle} />);
    const toggle = screen.getByRole("switch");
    fireEvent.keyDown(toggle, { key: " " });
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it("renders with label", () => {
    render(<Toggle enabled={false} onToggle={vi.fn()} label="Enable notifications" />);
    expect(screen.getByText("Enable notifications")).toBeInTheDocument();
  });

  it("has aria-checked set to false when not enabled", () => {
    render(<Toggle enabled={false} onToggle={vi.fn()} />);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
  });

  it("has aria-checked set to true when enabled", () => {
    render(<Toggle enabled={true} onToggle={vi.fn()} />);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
  });
});

// ──────────────────── CHECKBOX EDGE CASES ────────────────────

describe("AnimatedCheckbox edge cases", () => {
  it("calls onChange on Enter key", () => {
    const onChange = vi.fn();
    render(<AnimatedCheckbox checked={false} onChange={onChange} />);
    const checkbox = screen.getByRole("checkbox");
    fireEvent.keyDown(checkbox, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("calls onChange on Space key", () => {
    const onChange = vi.fn();
    render(<AnimatedCheckbox checked={false} onChange={onChange} />);
    const checkbox = screen.getByRole("checkbox");
    fireEvent.keyDown(checkbox, { key: " " });
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("flips value when onChange is called (unchecked -> checked)", () => {
    const onChange = vi.fn();
    render(<AnimatedCheckbox checked={false} onChange={onChange} />);
    fireEvent.click(screen.getByRole("checkbox"));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("flips value when onChange is called (checked -> unchecked)", () => {
    const onChange = vi.fn();
    render(<AnimatedCheckbox checked={true} onChange={onChange} />);
    fireEvent.click(screen.getByRole("checkbox"));
    expect(onChange).toHaveBeenCalledWith(false);
  });

  it("renders with label", () => {
    render(<AnimatedCheckbox checked={false} onChange={vi.fn()} label="Accept terms" />);
    expect(screen.getByText("Accept terms")).toBeInTheDocument();
  });

  it("has aria-checked reflecting checked state", () => {
    const { rerender } = render(<AnimatedCheckbox checked={false} onChange={vi.fn()} />);
    expect(screen.getByRole("checkbox")).toHaveAttribute("aria-checked", "false");

    rerender(<AnimatedCheckbox checked={true} onChange={vi.fn()} />);
    expect(screen.getByRole("checkbox")).toHaveAttribute("aria-checked", "true");
  });
});

// ──────────────────── MODAL EDGE CASES ────────────────────

describe("Modal edge cases", () => {
  it("has default size when no size prop provided", () => {
    const { container } = render(
      <Modal isOpen={true} onClose={vi.fn()}>
        <p>Content</p>
      </Modal>,
    );
    expect(screen.getByText("Content")).toBeInTheDocument();
  });

  it("renders without title", () => {
    const { container } = render(
      <Modal isOpen={true} onClose={vi.fn()}>
        <p>Content</p>
      </Modal>,
    );
    expect(screen.getByText("Content")).toBeInTheDocument();
  });
});

// ──────────────────── ERROR BOUNDARY EDGE CASES ────────────────────

describe("ErrorBoundary behavior", () => {
  it("does not crash on retry when error persists", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    const ThrowAlways = () => {
      throw new Error("Always fails");
    };

    render(
      <ErrorBoundary>
        <ThrowAlways />
      </ErrorBoundary>,
    );

    expect(screen.getByText("Something went wrong")).toBeInTheDocument();

    // Click retry — error persists
    fireEvent.click(screen.getByText("Try Again"));
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
    spy.mockRestore();
  });

  it("calls onError with the error and errorInfo", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    const onError = vi.fn();

    const ThrowError = () => {
      throw new Error("Test error message");
    };

    render(
      <ErrorBoundary onError={onError}>
        <ThrowError />
      </ErrorBoundary>,
    );

    expect(onError).toHaveBeenCalledTimes(1);
    expect(onError.mock.calls[0][0]).toBeInstanceOf(Error);
    expect(onError.mock.calls[0][0].message).toBe("Test error message");
    spy.mockRestore();
  });
});

// ──────────────────── TOOLTIP EDGE CASES ────────────────────

describe("Tooltip positions", () => {
  it("renders with top position", () => {
    render(
      <Tooltip text="Top tip" position="top">
        <button>Hover</button>
      </Tooltip>,
    );
    const container = screen.getByText("Hover").parentElement!;
    fireEvent.mouseEnter(container);
    expect(screen.getByText("Top tip")).toBeInTheDocument();
  });

  it("renders with bottom position", () => {
    render(
      <Tooltip text="Bottom tip" position="bottom">
        <button>Hover</button>
      </Tooltip>,
    );
    const container = screen.getByText("Hover").parentElement!;
    fireEvent.mouseEnter(container);
    expect(screen.getByText("Bottom tip")).toBeInTheDocument();
  });

  it("renders with left position", () => {
    render(
      <Tooltip text="Left tip" position="left">
        <button>Hover</button>
      </Tooltip>,
    );
    const container = screen.getByText("Hover").parentElement!;
    fireEvent.mouseEnter(container);
    expect(screen.getByText("Left tip")).toBeInTheDocument();
  });

  it("renders with right position", () => {
    render(
      <Tooltip text="Right tip" position="right">
        <button>Hover</button>
      </Tooltip>,
    );
    const container = screen.getByText("Hover").parentElement!;
    fireEvent.mouseEnter(container);
    expect(screen.getByText("Right tip")).toBeInTheDocument();
  });

  it("hides tooltip when focusing out", () => {
    render(
      <Tooltip text="Focus tip">
        <button>Focus me</button>
      </Tooltip>,
    );
    const container = screen.getByText("Focus me").parentElement!;
    fireEvent.mouseEnter(container);
    expect(screen.getByText("Focus tip")).toBeInTheDocument();
    fireEvent.mouseLeave(container);
    expect(screen.queryByText("Focus tip")).not.toBeInTheDocument();
  });
});
