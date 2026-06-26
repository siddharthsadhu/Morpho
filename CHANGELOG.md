# Changelog

## [0.1.0] — 2026-06-26

### Added
- **Authentication**: Email/password login with OAuth (Google, GitHub) support
- **Profile Management**: Full profile form with resume upload (PDF) and AI profile extraction
- **Job Search Agent**: Searches 9 job sources in parallel with AI-powered scoring (Gemini)
- **Fallback scoring**: Keyword-based matching when AI is rate-limited
- **Job Browsing**: Paginated table with filters (match score, work mode, level, job type, text search)
- **Job Details**: Full job view with description, match score, company research, and cover letter section
- **Company Research**: Browserbase web scraping + AI synthesis of company dossiers
- **Cover Letter Generation**: Tailored cover letters with tone selection, save, and PDF download
- **Application Tracking**: Pipeline with status updates (Applied → Interview → Offer → Rejected) and event history
- **Dashboard**: Stats bar, jobs-over-time chart, match distribution, application funnel, recent activity
- **Notifications**: Bell icon with dropdown, unread count, mark read/dismiss
- **Resume Generation**: Polished PDF resume generation from profile data via @react-pdf
- **Landing Page**: Hero with typewriter animation, How It Works, Features, Success Story, CTA
- **Dark Mode**: Light/dark/system theme with smooth transitions (next-themes)
- **Command Palette**: Cmd+K / Ctrl+K for quick navigation and actions
- **Responsive Design**: Mobile, tablet, desktop with bottom navigation on mobile
- **Custom Cursor**: Animated cursor effect on landing page
- **Analytics**: PostHog integration for product analytics
- **Documentation**: Comprehensive docs-as-code with 15+ markdown files

### Technical
- Next.js 16 with App Router (Server Components, API Routes, Server Actions)
- InsForge BaaS for PostgreSQL, Auth, and Storage
- Gemini 2.5 Pro/Flash via OpenAI-compatible endpoint
- Tailwind CSS v4 with theme-aware CSS variables
- Zustand with localStorage persistence
- Vitest + Testing Library for unit tests
- Playwright for E2E tests
