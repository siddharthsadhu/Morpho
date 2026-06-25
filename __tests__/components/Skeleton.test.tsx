import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import {
  CardSkeleton,
  StatsCardSkeleton,
  TableRowSkeleton,
  ProfileFormSkeleton,
} from "@/components/ui/Skeleton";

describe("Skeleton components", () => {
  it("CardSkeleton renders", () => {
    const { container } = render(<CardSkeleton />);
    expect(container.querySelector(".animate-pulse")).toBeInTheDocument();
  });

  it("StatsCardSkeleton renders", () => {
    const { container } = render(<StatsCardSkeleton />);
    const pulseElements = container.querySelectorAll(".animate-pulse");
    expect(pulseElements.length).toBeGreaterThan(0);
  });

  it("TableRowSkeleton renders", () => {
    const { container } = render(<TableRowSkeleton />);
    const pulseElements = container.querySelectorAll(".animate-pulse");
    expect(pulseElements.length).toBeGreaterThan(0);
  });

  it("ProfileFormSkeleton renders", () => {
    const { container } = render(<ProfileFormSkeleton />);
    const pulseElements = container.querySelectorAll(".animate-pulse");
    expect(pulseElements.length).toBeGreaterThan(0);
  });
});
