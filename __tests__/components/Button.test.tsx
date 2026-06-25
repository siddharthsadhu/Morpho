import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Button } from "@/components/ui/Button";

describe("Button", () => {
  it("renders children text", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });

  it("fires onClick when clicked", () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    fireEvent.click(screen.getByText("Click"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("does not fire onClick when disabled", () => {
    const handleClick = vi.fn();
    render(
      <Button onClick={handleClick} disabled>
        Disabled
      </Button>,
    );
    const button = screen.getByText("Disabled");
    expect(button.closest("button")).toBeDisabled();
    fireEvent.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("renders primary variant by default", () => {
    render(<Button>Primary</Button>);
    const button = screen.getByText("Primary").closest("button");
    expect(button).toHaveClass("bg-accent");
  });

  it("renders secondary variant", () => {
    render(<Button variant="secondary">Secondary</Button>);
    const button = screen.getByText("Secondary").closest("button");
    expect(button).toHaveClass("border-border");
  });

  it("renders ghost variant", () => {
    render(<Button variant="ghost">Ghost</Button>);
    const button = screen.getByText("Ghost").closest("button");
    expect(button).toHaveClass("text-text-secondary");
  });

  it("renders with small size", () => {
    render(<Button size="sm">Small</Button>);
    const button = screen.getByText("Small").closest("button");
    expect(button).toHaveClass("min-h-9");
  });

  it("renders with large size", () => {
    render(<Button size="lg">Large</Button>);
    const button = screen.getByText("Large").closest("button");
    expect(button).toHaveClass("min-h-12");
  });

  it("renders as submit button when type is submit", () => {
    render(<Button type="submit">Submit</Button>);
    const button = screen.getByText("Submit").closest("button");
    expect(button).toHaveAttribute("type", "submit");
  });

  it("has relative overflow-hidden for ripple containment", () => {
    render(<Button>Ripple</Button>);
    const button = screen.getByText("Ripple").closest("button");
    expect(button).toHaveClass("relative");
    expect(button).toHaveClass("overflow-hidden");
  });

  it("applies custom className", () => {
    render(<Button className="custom-class">Custom</Button>);
    const button = screen.getByText("Custom").closest("button");
    expect(button).toHaveClass("custom-class");
  });
});
