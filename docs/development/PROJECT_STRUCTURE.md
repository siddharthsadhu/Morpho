# Project Structure

## Top-Level Layout

```
morpho/
├── actions/          # Server Actions (form mutations)
├── agent/            # AI agent orchestration logic
├── ai/               # AI documentation (NEW)
├── app/              # Next.js App Router (pages + API)
├── components/       # React components by domain
├── context/          # OLD — to be removed after docs migration
├── docs/             # Project documentation (NEW)
├── e2e/              # Playwright end-to-end tests
├── hooks/            # Custom React hooks
├── lib/              # Shared utilities and services
├── migrations/       # SQL migration files
├── store/            # Zustand state management
├── types/            # TypeScript type definitions
├── __tests__/        # Vitest unit tests
├── proxy.ts          # Middleware for session refresh
├── next.config.ts    # Next.js configuration
├── tailwind.config   # Tailwind CSS (via postcss)
└── package.json      # Dependencies and scripts
```

## Directory Details

### `actions/`
Server Actions (`"use server"`) for profile management and resume processing.

| File | Purpose |
|------|---------|
| `profile.ts` | `saveProfile()`, `uploadResume()`, `extractProfile()` |

### `agent/`
AI orchestration logic for company research.

| File | Purpose |
|------|---------|
| `research.ts` | Company research pipeline: web scraping → AI synthesis → dossier |

### `app/`
Next.js App Router — pages, layouts, and API routes.

```
app/
├── (auth)/                 # Auth pages (login group)
│   ├── callback/           # OAuth callback handler
│   └── login/              # Login page
├── api/                    # API route handlers
│   ├── agent/find/         # Job search + scoring
│   ├── agent/research/     # Company research
│   ├── applications/       # Application CRUD
│   ├── auth/               # Logout, OAuth, refresh
│   ├── cover-letter/       # Generate, save, download
│   ├── jobs/               # Job listing/filtering
│   ├── notifications/      # Notification CRUD
│   └── resume/             # Download, generate
├── applications/           # Application tracking page
├── dashboard/              # Dashboard + analytics page
├── find-jobs/              # Job search + browse pages
├── privacy/                # Privacy policy page
├── profile/                # Profile management page
├── terms/                  # Terms of service page
├── layout.tsx              # Root layout
├── page.tsx                # Landing page
├── providers.tsx           # Theme provider
└── globals.css             # Global styles + Tailwind
```

### `components/`
React components organized by domain.

| Directory | Purpose |
|-----------|---------|
| `analytics/` | PostHog integration components |
| `animations/` | AnimatedLogo, ScrollProgressBar, TextReveal, Typewriter |
| `auth/` | LoginCard |
| `dashboard/` | StatsBar, AnalyticsCharts, RecentActivity |
| `find-jobs/` | FindJobsClient, JobsTable, JobFilters, SearchControls, JobsPagination |
| `homepage/` | Hero, Features, HowItWorks, CTASection, SuccessStory |
| `job-details/` | JobDescription, MatchScore, CompanyResearch, CoverLetterSection, JobActions |
| `layout/` | Navbar, Footer, Logo, CustomCursor |
| `mobile/` | BottomNav |
| `notifications/` | NotificationCenter |
| `profile/` | ProfileForm, ResumeSection, ProfilePageClient, ConnectedAccounts |
| `ui/` | Button, Modal, ThemeToggle, CommandPalette, Toast, Tooltip, etc. |

### `lib/`
Shared utilities and service integrations.

| File | Purpose |
|------|---------|
| `auth.ts` | `getCurrentUser()`, `requireUser()` auth helpers |
| `insforge-server.ts` | SSR client creation |
| `insforge-client.ts` | Browser client creation |
| `job-sources/` | 9 individual job source scrapers + index |
| `adzuna.ts` | Adzuna API client |
| `job-classifiers.ts` | Work mode and seniority level classifiers |
| `profile-utils.ts` | Profile completion calculation |
| `validation.ts` | Zod schemas for all data validation |
| `utils.ts` | Shared utility functions |
| `posthog-server.ts` | PostHog server-side client |
| `posthog-client.ts` | PostHog client-side client |
| `browserbase.ts` | Browserbase web scraping client |
| `logger.ts` | Logging utility |

### `migrations/`
SQL migrations executed against the InsForge PostgreSQL database. Each file is prefixed with a timestamp for ordering.

### `store/`
Zustand store with localStorage persistence for:
- User session (cached)
- Profile summary
- UI state (sidebar)
- Toast notifications
- Search history
- Jobs cache freshness

### `types/`
Global TypeScript type definitions.

| Type | Purpose |
|------|---------|
| `Profile` | Full user profile |
| `WorkExperience` | Work history entry |
| `Education` | Education entry |
| `Job` | Job listing with scores and research |
| `Application` | Application with status pipeline |
| `ApplicationEvent` | Application status change event |
| `AgentRun` | Job search execution |
| `AgentLog` | Agent execution log |
| `CompanyResearchDossier` | Company research result |

## Naming Conventions

- **Files**: kebab-case (e.g., `job-sources/index.ts`)
- **Components**: PascalCase (e.g., `NotificationCenter.tsx`)
- **Functions**: camelCase (e.g., `getCurrentUser()`)
- **Database columns**: snake_case (e.g., `match_score`)
- **API routes**: kebab-case (e.g., `/api/cover-letter/generate`)
- **CSS classes**: Tailwind utility classes, no custom CSS
