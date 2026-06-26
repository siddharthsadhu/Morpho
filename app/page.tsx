import dynamic from "next/dynamic";
import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/homepage/Hero";

const HowItWorks = dynamic(() => import("@/components/homepage/HowItWorks").then((m) => ({ default: m.HowItWorks })), {
  loading: () => <div className="h-72 animate-pulse rounded-2xl bg-surface mx-4 sm:mx-6 lg:mx-8" />,
});

const Features = dynamic(() => import("@/components/homepage/Features").then((m) => ({ default: m.Features })), {
  loading: () => <div className="h-64 animate-pulse rounded-2xl bg-surface mx-4 sm:mx-6 lg:mx-8" />,
});

const SuccessStory = dynamic(() => import("@/components/homepage/SuccessStory").then((m) => ({ default: m.SuccessStory })), {
  loading: () => <div className="h-48 animate-pulse rounded-2xl bg-surface mx-4 sm:mx-6 lg:mx-8" />,
});

const CTASection = dynamic(() => import("@/components/homepage/CTASection").then((m) => ({ default: m.CTASection })), {});

const Footer = dynamic(() => import("@/components/layout/Footer").then((m) => ({ default: m.Footer })), {});

const dividerClassName =
  "landing-divider mx-auto h-8 max-w-[1440px] border-x border-border bg-surface";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main" className="pb-0">
        <Hero />
        <Suspense fallback={<div className="h-72 animate-pulse rounded-2xl bg-surface mx-4 sm:mx-6 lg:mx-8" />}>
          <HowItWorks />
        </Suspense>
        <div className="px-4 sm:px-6 lg:px-8">
          <div className={dividerClassName} />
        </div>
        <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-surface mx-4 sm:mx-6 lg:mx-8" />}>
          <Features />
        </Suspense>
        <div className="px-4 sm:px-6 lg:px-8">
          <div className={dividerClassName} />
        </div>
        <Suspense fallback={<div className="h-48 animate-pulse rounded-2xl bg-surface mx-4 sm:mx-6 lg:mx-8" />}>
          <SuccessStory />
        </Suspense>
        <div className="px-4 sm:px-6 lg:px-8">
          <div className={dividerClassName} />
        </div>
        <Suspense fallback={null}>
          <CTASection />
        </Suspense>
      </main>
      <div className="px-4 sm:px-6 lg:px-8">
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
}