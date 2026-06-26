# Feature List

## 1. Authentication

| Property | Value |
|----------|-------|
| **Purpose** | User registration, login, session management |
| **Inputs** | Email + password, OAuth providers |
| **Outputs** | Authenticated session with JWT tokens |
| **Dependencies** | InsForge Auth (BaaS) |
| **Status** | ✅ Complete |

Supports email/password sign-up, sign-in, OAuth (Google, GitHub), session refresh, and logout with cookie cleanup.

## 2. Profile Management

| Property | Value |
|----------|-------|
| **Purpose** | Store and edit candidate profile data |
| **Inputs** | Form fields (name, skills, experience, education, preferences) |
| **Outputs** | Saved profile in database, completion score |
| **Dependencies** | InsForge Database (profiles table), InsForge Storage (resumes) |
| **Status** | ✅ Complete |

Includes resume upload (PDF), AI-powered profile extraction from resume, manual field editing, and profile completion tracking.

## 3. Job Search (Agent)

| Property | Value |
|----------|-------|
| **Purpose** | Search multiple job boards with AI scoring |
| **Inputs** | Job title, location, user profile |
| **Outputs** | Scored job list with match reasons |
| **Dependencies** | 9 job source APIs, Gemini AI, InsForge Database |
| **Status** | ✅ Complete |

Orchestrates parallel search across 9 sources, deduplicates results, scores each job against the user's profile using AI (with keyword fallback), and persists results to the database.

## 4. Job Browsing & Filtering

| Property | Value |
|----------|-------|
| **Purpose** | Browse, filter, and sort saved jobs |
| **Inputs** | Search text, match score range, work mode, level, job type |
| **Outputs** | Filtered, paginated job list |
| **Dependencies** | InsForge Database (jobs table), in-memory classifiers |
| **Status** | ✅ Complete |

Supports text search, match score filtering (high/low), remote/hybrid/onsite filtering, seniority level filtering, full-time/part-time/contract/internship filtering, and sort by score or date.

## 5. Company Research

| Property | Value |
|----------|-------|
| **Purpose** | Auto-generate company research dossiers |
| **Inputs** | Job ID, company name |
| **Outputs** | Research dossier (overview, tech stack, culture, interview prep) |
| **Dependencies** | Browserbase web scraping, Gemini AI synthesis |
| **Status** | ✅ Complete |

Scrapes company website, reads job posting details, and synthesizes a structured dossier with company overview, tech stack, culture insights, candidate's edge, gaps to address, smart questions, and interview preparation tips.

## 6. Cover Letter Generation

| Property | Value |
|----------|-------|
| **Purpose** | Generate tailored cover letters per job |
| **Inputs** | Job ID, tone preference |
| **Outputs** | Generated cover letter text + optional PDF download |
| **Dependencies** | Gemini AI, @react-pdf/renderer |
| **Status** | ✅ Complete |

Generates a cover letter matching the job requirements to the user's profile, with selectable tone (Professional, Conversational, Enthusiastic, Concise). Supports saving and downloading as PDF.

## 7. Application Tracking

| Property | Value |
|----------|-------|
| **Purpose** | Track job applications through pipeline stages |
| **Inputs** | Job ID, status updates, notes |
| **Outputs** | Application records with event history |
| **Dependencies** | InsForge Database (applications, application_events tables) |
| **Status** | ✅ Complete |

Supports marking jobs as applied, updating status (Applied → Interview → Offer → Rejected), adding notes, viewing application event history, and tracking application funnel metrics.

## 8. Dashboard & Analytics

| Property | Value |
|----------|-------|
| **Purpose** | Visualize job search progress and metrics |
| **Inputs** | User's job data, application data, agent runs |
| **Outputs** | Charts, stats, recent activity |
| **Dependencies** | Recharts library, InsForge Database |
| **Status** | ✅ Complete |

Displays stats bar (total jobs, avg match rate, companies researched, jobs this week, applications, conversion rate), jobs-over-time chart, company research activity chart, match score distribution chart, application funnel chart, and recent activity feed.

## 9. Notifications

| Property | Value |
|----------|-------|
| **Purpose** | Alert users to new matches and updates |
| **Inputs** | Notification records from backend |
| **Outputs** | Bell icon badge + dropdown list |
| **Dependencies** | InsForge Database (notifications table) |
| **Status** | ✅ Complete |

Shows unread count badge on bell icon, dropdown list with notification type icons (job_found, company_researched, application_update, info), mark-all-read and individual dismiss actions, and 30-second auto-polling.

## 10. Theme System

| Property | Value |
|----------|-------|
| **Purpose** | Light/dark mode with smooth transitions |
| **Inputs** | User toggle or system preference |
| **Outputs** | Theme class on `<html>` element |
| **Dependencies** | next-themes, Tailwind CSS dark mode |
| **Status** | ✅ Complete |

Supports light, dark, and system-default themes with smooth transitions, persisted preference, and accessible toggle button.

## 11. Resume Management

| Property | Value |
|----------|-------|
| **Purpose** | Upload, parse, and generate resumes |
| **Inputs** | PDF file |
| **Outputs** | Stored PDF, extracted profile data, generated PDF |
| **Dependencies** | InsForge Storage, pdf-parse, @react-pdf/renderer, Gemini AI |
| **Status** | ✅ Complete |

Upload PDF resume to private storage, extract structured profile data using AI, view/download current resume, and generate a polished PDF resume from saved profile data.

## 12. Command Palette

| Property | Value |
|----------|-------|
| **Purpose** | Quick keyboard-driven navigation |
| **Inputs** | Keyboard shortcut (Cmd+K / Ctrl+K) |
| **Outputs** | Searchable command menu |
| **Dependencies** | cmdk library |
| **Status** | ✅ Complete |

Searchable command palette with keyboard shortcut, navigation to all pages, quick actions (theme toggle, sign out).

## 13. Landing Page

| Property | Value |
|----------|-------|
| **Purpose** | Marketing page for new users |
| **Inputs** | None (static content) |
| **Outputs** | Rendered landing page |
| **Dependencies** | motion/react animations |
| **Status** | ✅ Complete |

Hero section with animated typewriter, How It Works section with step-by-step cards, Features grid, Success Story testimonial, CTA section, and FAQ footer.
