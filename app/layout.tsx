import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { ToastProvider } from "@/components/ui/Toast";
import { BottomNav } from "@/components/mobile/BottomNav";
import { ScrollProgressBar } from "@/components/animations/ScrollProgressBar";
import { Providers } from "./providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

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
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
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