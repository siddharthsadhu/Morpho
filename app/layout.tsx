import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Providers } from "./providers";
import "./globals.css";

const CustomCursor = dynamic(() => import("@/components/layout/CustomCursor").then((m) => ({ default: m.CustomCursor })));

const CommandPalette = dynamic(() => import("@/components/ui/CommandPalette").then((m) => ({ default: m.CommandPalette })));

const ToastProvider = dynamic(() => import("@/components/ui/Toast").then((m) => ({ default: m.ToastProvider })));

const BottomNav = dynamic(() => import("@/components/mobile/BottomNav").then((m) => ({ default: m.BottomNav })));

const ScrollProgressBar = dynamic(() => import("@/components/animations/ScrollProgressBar").then((m) => ({ default: m.ScrollProgressBar })));

export const metadata: Metadata = {
  title: "Morpho",
  description:
    "Morpho is an AI-powered job search assistant that finds roles, scores them against your profile, and researches companies so you can apply faster.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex min-h-full flex-col bg-background">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[99999] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent focus:shadow-card focus:outline-none focus:ring-2 focus:ring-accent">
          Skip to main content
        </a>
        <Providers>
          {children}
          <CommandPalette />
        </Providers>
        <ScrollProgressBar />
        <ToastProvider />
        <BottomNav />
        <CustomCursor />
      </body>
    </html>
  );
}