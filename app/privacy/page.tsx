import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy — Morpho",
  description: "Morpho's privacy policy explains how we collect, use, and protect your personal data.",
};

const sections = [
  {
    title: "Information We Collect",
    content:
      "We collect information you provide when creating an account, filling out your profile, uploading a resume, and using our job search features. This includes your name, email address, work history, skills, education, job preferences, and uploaded documents. We also collect usage data such as pages visited, features used, and search queries to improve our service.",
  },
  {
    title: "How We Use Your Information",
    content:
      "Your information is used to provide, maintain, and improve Morpho's services. This includes matching you with relevant job opportunities, generating tailored application materials, conducting company research, and personalizing your experience. We use AI models (including OpenAI's GPT-4o) to process profile data for job matching and content generation — your data is never used to train or improve these models.",
  },
  {
    title: "Data Sharing & Third Parties",
    content:
      "We share data only with trusted third-party services essential to Morpho's operation: InsForge (authentication, database, storage), OpenAI (AI-powered matching and generation), Browserbase (automated company research), PostHog (product analytics), and Adzuna (job listing discovery). These providers process data solely on our behalf under strict data processing agreements. We never sell your personal information to third parties.",
  },
  {
    title: "Data Storage & Security",
    content:
      "Your data is stored securely on InsForge's infrastructure with encryption at rest and in transit. We implement industry-standard security measures including Row Level Security (RLS) policies that ensure each user can only access their own data. Resume PDFs are stored in private storage buckets with path-scoped access controls.",
  },
  {
    title: "Data Retention",
    content:
      "We retain your data for as long as your account is active. If you delete your account, we remove or anonymize your personal data within 30 days. Usage analytics data (PostHog) is retained according to their retention policy but is anonymized and not personally identifiable.",
  },
  {
    title: "Your Rights",
    content:
      "You have the right to access, correct, or delete your personal data at any time through your profile settings. You can export your data by contacting support. You may also request restriction of processing or object to processing. To exercise these rights, contact us at privacy@morpho.app.",
  },
  {
    title: "Cookies & Tracking",
    content:
      "We use essential cookies for authentication and session management. We also use PostHog analytics cookies to understand how you interact with the app — these are optional and can be disabled in your browser settings. We do not use third-party tracking cookies or advertising cookies.",
  },
  {
    title: "Changes to This Policy",
    content:
      "We may update this privacy policy from time to time. Material changes will be notified via email or an in-app notification. Continued use of Morpho after changes constitutes acceptance of the updated policy.",
  },
  {
    title: "Contact Us",
    content:
      "If you have questions about this privacy policy or your data, please contact us at privacy@morpho.app or write to Morpho, 100 Innovation Drive, San Francisco, CA 94105.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-surface p-8 shadow-card sm:p-12">
          <div className="mb-10">
            <h1 className="text-[clamp(1.8rem,3vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-text-slate">
              Privacy Policy
            </h1>
            <p className="mt-3 text-sm text-text-muted">
              Last updated: June 25, 2026
            </p>
            <p className="mt-4 text-base leading-7 text-text-secondary">
              At Morpho, we take your privacy seriously. This policy explains how we collect,
              use, and protect your personal information when you use our AI-powered job search
              assistant.
            </p>
          </div>

          <div className="space-y-8">
            {sections.map((section, index) => (
              <div key={section.title}>
                <h2 className="flex items-start gap-3 text-base font-semibold leading-6 text-text-primary">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md bg-accent-muted text-xs font-bold text-accent">
                    {index + 1}
                  </span>
                  {section.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-text-secondary pl-9">
                  {section.content}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 border-t border-border pt-8">
            <p className="text-sm leading-6 text-text-muted">
              For any privacy-related inquiries, please contact{" "}
              <a
                href="mailto:privacy@morpho.app"
                className="font-medium text-accent hover:underline"
              >
                privacy@morpho.app
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <div className="px-4 sm:px-6 lg:px-8">
        <Footer />
      </div>
    </>
  );
}
