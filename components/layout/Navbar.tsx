"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";

import { Logo } from "@/components/layout/Logo";
import { PostHogLogoutLink } from "@/components/analytics/PostHogLogoutLink";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { NotificationCenter } from "@/components/notifications/NotificationCenter";

const navigationItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/find-jobs", label: "Find Jobs" },
  { href: "/applications", label: "Applications" },
  { href: "/profile", label: "Profile" },
];

const ACCESS_TOKEN_COOKIE = "insforge_access_token";

function hasAuthCookie(): boolean {
  if (typeof document === "undefined") return false;
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${ACCESS_TOKEN_COOKIE}=(.*?)(?:;|$)`),
  );
  return match !== null && !!match[1];
}

type Props = {
  isAuthenticated?: boolean;
};

export function Navbar({ isAuthenticated: propIsAuthenticated }: Props) {
  const pathname = usePathname();
  const [clientAuth] = useState(hasAuthCookie);

  // Use server prop if provided (pages that already checked auth),
  // otherwise fall back to client-side cookie check.
  const isAuthenticated =
    propIsAuthenticated ?? clientAuth;

  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-8 md:flex">
          {navigationItems.map((item) => {
            const isActive =
              item.href === "/find-jobs"
                ? pathname.startsWith("/find-jobs")
                : pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "text-sm font-medium transition-colors",
                  isActive
                    ? "text-accent"
                    : "text-text-dark hover:text-text-primary",
                ].join(" ")}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          {isAuthenticated ? (
            <>
              <NotificationCenter />
              <PostHogLogoutLink className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary sm:gap-2">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Sign out</span>
              </PostHogLogoutLink>
            </>
          ) : (
            <Link href="/login" className="landing-button-primary min-h-10 px-4">
              Start for free
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
