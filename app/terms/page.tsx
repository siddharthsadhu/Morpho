import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Terms of Service — Morpho",
  description: "Morpho's terms of service govern your use of our AI-powered job search assistant.",
};

const sections = [
  {
    title: "Acceptance of Terms",
    content:
      "By accessing or using Morpho, you agree to be bound by these Terms of Service. If you do not agree, you may not use the service. These terms apply to all users, including those who access the service without creating an account.",
  },
  {
    title: "Description of Service",
    content:
      "Morpho is an AI-powered job search assistant that helps users discover job opportunities, match roles to their profile, research companies, and prepare application materials. The service includes profile management, resume processing, AI-powered job matching and content generation, company research automation, and analytics tracking. Features may be added, modified, or removed at any time.",
  },
  {
    title: "Account Registration",
    content:
      "You must create an account to use Morpho's core features. You agree to provide accurate, current, and complete information during registration. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must notify us immediately of any unauthorized use of your account.",
  },
  {
    title: "User Responsibilities",
    content:
      "You agree to use Morpho only for lawful purposes and in accordance with these terms. You may not: (a) use the service for any illegal or unauthorized purpose; (b) attempt to access another user's account or data; (c) use the service to spam, harass, or mislead others; (d) submit false or misleading information in your profile; (e) use automated tools to scrape, mine, or extract data from the service; (f) interfere with the proper functioning of the service.",
  },
  {
    title: "AI-Generated Content",
    content:
      "Morpho uses artificial intelligence (including OpenAI's GPT-4o) to generate job match scores, match reasoning, resume content, and company research dossiers. AI-generated content is provided as a tool to assist your job search — it may contain errors, inaccuracies, or omissions. You are solely responsible for reviewing and verifying all AI-generated content before using it in applications or decisions. Morpho makes no guarantees about the accuracy, completeness, or fitness of AI-generated outputs.",
  },
  {
    title: "Intellectual Property",
    content:
      "Morpho's software, design, branding, and content (excluding user-generated content) are owned by Morpho and protected by intellectual property laws. You retain all rights to your profile data, uploaded resumes, and other user-generated content. By using Morpho, you grant us a limited license to process your data as necessary to provide the service.",
  },
  {
    title: "Third-Party Services",
    content:
      "Morpho integrates with third-party services including InsForge (backend infrastructure), OpenAI (AI processing), Browserbase (browser automation), PostHog (analytics), and Adzuna (job listings). Your use of these services is subject to their respective terms and privacy policies. We are not responsible for the availability, accuracy, or conduct of third-party services.",
  },
  {
    title: "Limitation of Liability",
    content:
      "Morpho is provided 'as is' without warranties of any kind, either express or implied. We do not guarantee that you will find a job, receive interview invitations, or obtain employment through use of the service. In no event shall Morpho be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the service. Our total liability shall not exceed the amount paid by you for the service in the twelve months preceding the claim.",
  },
  {
    title: "Service Availability",
    content:
      "We strive to maintain high availability but do not guarantee uninterrupted access. The service may be temporarily unavailable for maintenance, updates, or due to circumstances beyond our control. We reserve the right to modify, suspend, or discontinue any part of the service with reasonable notice.",
  },
  {
    title: "Termination",
    content:
      "You may delete your account at any time through your profile settings. We may suspend or terminate your account if you violate these terms. Upon termination, your access to the service ceases, and we will delete or anonymize your personal data within 30 days in accordance with our privacy policy.",
  },
  {
    title: "Changes to Terms",
    content:
      "We may update these terms from time to time. Material changes will be notified via email or in-app notification. Continued use of Morpho after changes take effect constitutes acceptance of the updated terms.",
  },
  {
    title: "Governing Law",
    content:
      "These terms are governed by the laws of the State of California, without regard to its conflict of law principles. Any disputes arising from these terms shall be resolved in the courts of San Francisco County, California.",
  },
  {
    title: "Contact",
    content:
      "For questions about these terms, please contact us at legal@morpho.app or write to Morpho, 100 Innovation Drive, San Francisco, CA 94105.",
  },
];

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-surface p-8 shadow-card sm:p-12">
          <div className="mb-10">
            <h1 className="text-[clamp(1.8rem,3vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-text-slate">
              Terms of Service
            </h1>
            <p className="mt-3 text-sm text-text-muted">
              Last updated: June 25, 2026
            </p>
            <p className="mt-4 text-base leading-7 text-text-secondary">
              These terms govern your use of Morpho. By using the service, you agree to these
              terms. Please read them carefully.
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
              For any legal inquiries, please contact{" "}
              <a
                href="mailto:legal@morpho.app"
                className="font-medium text-accent hover:underline"
              >
                legal@morpho.app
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
