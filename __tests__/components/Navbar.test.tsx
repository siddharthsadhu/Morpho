import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Navbar } from "@/components/layout/Navbar";

describe("Navbar", () => {
  it("renders the logo", () => {
    render(<Navbar />);
    const logo = screen.getByAltText("Morpho");
    expect(logo).toBeInTheDocument();
  });

  it("shows all navigation links when not authenticated", () => {
    render(<Navbar />);
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Find Jobs")).toBeInTheDocument();
    expect(screen.getByText("Applications")).toBeInTheDocument();
    expect(screen.getByText("Profile")).toBeInTheDocument();
  });

  it("shows 'Start for free' when not authenticated", () => {
    render(<Navbar />);
    expect(screen.getByText("Start for free")).toBeInTheDocument();
  });

  it("shows sign out when authenticated", () => {
    render(<Navbar isAuthenticated />);
    expect(screen.getByText("Sign out")).toBeInTheDocument();
  });

  it("shows notification bell when authenticated", () => {
    render(<Navbar isAuthenticated />);
    const bellButton = screen.getByLabelText(/notifications/i);
    expect(bellButton).toBeInTheDocument();
  });

  it("has correct nav link hrefs", () => {
    render(<Navbar />);
    const dashboardLink = screen.getByText("Dashboard").closest("a");
    expect(dashboardLink).toHaveAttribute("href", "/dashboard");
    const findJobsLink = screen.getByText("Find Jobs").closest("a");
    expect(findJobsLink).toHaveAttribute("href", "/find-jobs");
    const profileLink = screen.getByText("Profile").closest("a");
    expect(profileLink).toHaveAttribute("href", "/profile");
  });
});
