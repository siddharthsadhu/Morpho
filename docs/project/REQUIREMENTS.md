# Requirements

## Functional Requirements

### FR-1: Authentication
- FR-1.1 Users shall register with email and password
- FR-1.2 Users shall sign in with email/password or OAuth (Google, GitHub)
- FR-1.3 User sessions shall persist via httpOnly refresh tokens
- FR-1.4 Users shall sign out, clearing all session data

### FR-2: Profile Management
- FR-2.1 Users shall create and edit their profile (name, contact, skills, etc.)
- FR-2.2 Users shall upload a PDF resume
- FR-2.3 The system shall extract structured profile data from uploaded PDF resumes using AI
- FR-2.4 Profile completion shall be calculated and displayed
- FR-2.5 Users shall generate a polished PDF resume from saved profile data

### FR-3: Job Search
- FR-3.1 Users shall search jobs by title and location
- FR-3.2 The system shall query 9+ job sources in parallel
- FR-3.3 Results shall be deduplicated by title + company
- FR-3.4 Each job shall be scored (0-100) against the user's profile using AI
- FR-3.5 If AI scoring fails, fallback keyword matching shall be used
- FR-3.6 Scored jobs shall be persisted to the database
- FR-3.7 Users shall see a summary of search results with source breakdowns

### FR-4: Job Browsing
- FR-4.1 Users shall browse saved jobs in a paginated table
- FR-4.2 Users shall filter by match score (high/low), work mode, level, job type
- FR-4.3 Users shall search by title or company name
- FR-4.4 Users shall sort by match score, newest, or oldest
- FR-4.5 Users shall view job details including description, requirements, benefits

### FR-5: Company Research
- FR-5.1 Users shall trigger company research for any job
- FR-5.2 The system shall scrape the company website using browser automation
- FR-5.3 The system shall synthesize a structured research dossier using AI
- FR-5.4 The dossier shall include company overview, tech stack, culture, and interview prep
- FR-5.5 Research results shall be cached and displayed on the job detail page

### FR-6: Cover Letters
- FR-6.1 Users shall generate a cover letter for any job
- FR-6.2 Users shall select a tone (Professional, Conversational, Enthusiastic, Concise)
- FR-6.3 Generated cover letters shall be savable and downloadable as PDF

### FR-7: Application Tracking
- FR-7.1 Users shall mark jobs as applied
- FR-7.2 Users shall update application status (Applied → Interview → Offer → Rejected)
- FR-7.3 Users shall add notes to applications
- FR-7.4 Application status changes shall be logged as events
- FR-7.5 The dashboard shall show application funnel metrics

### FR-8: Notifications
- FR-8.1 The system shall create notifications for new job matches
- FR-8.2 The system shall create notifications for company research completion
- FR-8.3 The system shall create notifications for application status changes
- FR-8.4 Users shall view notifications in a dropdown from the navbar
- FR-8.5 Users shall dismiss individual notifications
- FR-8.6 Users shall mark all notifications as read

### FR-9: Dashboard
- FR-9.1 The dashboard shall display key stats (total jobs, avg match, etc.)
- FR-9.2 The dashboard shall show charts (jobs over time, match distribution, funnel)
- FR-9.3 The dashboard shall show recent activity feed
- FR-9.4 The dashboard shall alert users to incomplete profiles

### FR-10: Theme
- FR-10.1 Users shall toggle between light and dark themes
- FR-10.2 The theme preference shall persist across sessions
- FR-10.3 The system shall respect the user's OS-level theme preference by default

## Non-Functional Requirements

### NFR-1: Performance
- NFR-1.1 Job search across all sources shall complete within 30 seconds
- NFR-1.2 Page loads shall show loading states within 200ms
- NFR-1.3 Dashboard queries shall complete within 2 seconds

### NFR-2: Scalability
- NFR-2.1 The system shall handle 100+ concurrent users
- NFR-2.2 Job source APIs shall be called in parallel (not sequential)
- NFR-2.3 One failing job source shall not block others (allSettled pattern)

### NFR-3: Security
- NFR-3.1 All API routes shall require authentication
- NFR-3.2 Storage files shall be private with per-user RLS policies
- NFR-3.3 JWT tokens shall be stored in httpOnly cookies
- NFR-3.4 CSRF protection shall be implemented for auth endpoints

### NFR-4: Reliability
- NFR-4.1 AI scoring shall have a fallback keyword matcher
- NFR-4.2 API errors shall return graceful messages, not stack traces
- NFR-4.3 The app shall not crash when a third-party API is unavailable

### NFR-5: Usability
- NFR-5.1 The UI shall be responsive (mobile, tablet, desktop)
- NFR-5.2 Keyboard shortcuts shall be supported (Cmd+K for command palette)
- NFR-5.3 Loading states and skeletons shall be shown during data fetching
- NFR-5.4 Error states shall have clear, actionable messages

## Constraints

- C-1: Must use InsForge as the BaaS (database, auth, storage)
- C-2: Must use Tailwind CSS v3.4 (not v4)
- C-3: Must use Next.js 16 (App Router)
- C-4: AI integration uses Gemini via OpenAI-compatible endpoint
- C-5: Must use TypeScript throughout

## Assumptions

- A-1: Users have a reliable internet connection
- A-2: Users are searching for tech/software roles
- A-3: External job APIs may have rate limits and intermittent failures
- A-4: AI model availability and quotas are managed by the provider
