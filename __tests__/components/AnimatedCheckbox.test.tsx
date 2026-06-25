import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { AnimatedCheckbox } from "@/components/ui/AnimatedCheckbox";

describe("AnimatedCheckbox", () => {
  it("renders unchecked by default", () => {
    render(<AnimatedCheckbox checked={false} onChange={vi.fn()} />);
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toHaveAttribute("aria-checked", "false");
  });

  it("renders checked when checked is true", () => {
    render(<AnimatedCheckbox checked={true} onChange={vi.fn()} />);
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toHaveAttribute("aria-checked", "true");
  });

  it("calls onChange with inverted value when clicked", () => {
    const handleChange = vi.fn();
    render(<AnimatedCheckbox checked={false} onChange={handleChange} />);
    fireEvent.click(screen.getByRole("checkbox"));
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it("calls onChange(false) when checked and clicked", () => {
    const handleChange = vi.fn();
    render(<AnimatedCheckbox checked={true} onChange={handleChange} />);
    fireEvent.click(screen.getByRole("checkbox"));
    expect(handleChange).toHaveBeenCalledWith(false);
  });

  it("responds to keyboard Enter", () => {
    const handleChange = vi.fn();
    render(<AnimatedCheckbox checked={false} onChange={handleChange} />);
    const checkbox = screen.getByRole("checkbox");
    fireEvent.keyDown(checkbox, { key: "Enter" });
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it("responds to keyboard Space", () => {
    const handleChange = vi.fn();
    render(<AnimatedCheckbox checked={false} onChange={handleChange} />);
    const checkbox = screen.getByRole("checkbox");
    fireEvent.keyDown(checkbox, { key: " " });
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it("renders label when provided", () => {
    render(
      <AnimatedCheckbox
        checked={false}
        onChange={vi.fn()}
        label="Accept terms"
      />,
    );
    expect(screen.getByText("Accept terms")).toBeInTheDocument();
  });

  it("has correct role", () => {
    render(<AnimatedCheckbox checked={false} onChange={vi.fn()} />);
    expect(screen.getByRole("checkbox")).toBeInTheDocument();
  });
});
