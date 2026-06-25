import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { BottomNav } from "@/components/mobile/BottomNav";

const mockUsePathname = vi.fn().mockReturnValue("/dashboard");

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    refresh: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => mockUsePathname(),
  useSearchParams: () => new URLSearchParams(),
  redirect: vi.fn(),
}));

describe("BottomNav", () => {
  beforeEach(() => {
    mockUsePathname.mockReturnValue("/dashboard");
  });

  it("renders all four navigation items", () => {
    render(<BottomNav />);
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Search")).toBeInTheDocument();
    expect(screen.getByText("Apps")).toBeInTheDocument();
    expect(screen.getByText("Profile")).toBeInTheDocument();
  });

  it("has correct hrefs for each nav item", () => {
    render(<BottomNav />);
    expect(screen.getByText("Home").closest("a")).toHaveAttribute("href", "/dashboard");
    expect(screen.getByText("Search").closest("a")).toHaveAttribute("href", "/find-jobs");
    expect(screen.getByText("Apps").closest("a")).toHaveAttribute("href", "/applications");
    expect(screen.getByText("Profile").closest("a")).toHaveAttribute("href", "/profile");
  });

  it("hides on the home page", () => {
    mockUsePathname.mockReturnValue("/");
    const { container } = render(<BottomNav />);
    expect(container.innerHTML).toBe("");
  });

  it("hides on the login page", () => {
    mockUsePathname.mockReturnValue("/login");
    const { container } = render(<BottomNav />);
    expect(container.innerHTML).toBe("");
  });

  it("renders all icons as SVG elements", () => {
    const { container } = render(<BottomNav />);
    const svgs = container.querySelectorAll("svg");
    expect(svgs.length).toBe(4);
  });
});
