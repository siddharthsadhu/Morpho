# Project Knowledge

> The single "brain" document. If you only read one file before modifying this project, read this.

## Identity

**Morpho** is an AI-powered job search assistant. It searches 9+ job boards in parallel, scores each job against your profile using AI, researches companies, generates cover letters, and tracks applications through a pipeline.

**Stack**: Next.js 16 (App Router) + InsForge BaaS (PostgreSQL, Auth, Storage) + Tailwind CSS v4 + Gemini AI (via OpenAI-compatible endpoint)

## Core Architecture

```
Browser → Next.js Server (API Routes + Server Components + Server Actions)
         → InsForge BaaS (DB, Auth, Storage)
         → External APIs (9 job sources, Gemini, Browserbase, PostHog)
```

## Key Files

| File | Why It Matters |
|------|---------------|
| `actions/profile.ts` | Resume upload, profile save, AI profile extraction |
| `agent/research.ts` | Company research pipeline (Browserbase + Gemini) |
| `app/api/agent/find/route.ts` | Job search orchestration (9 sources + AI scoring) |
| `app/api/notifications/route.ts` | Notification CRUD with GET/PATCH/DELETE |
| `components/layout/Navbar.tsx` | Navigation with auth-aware UI |
| `components/notifications/NotificationCenter.tsx` | Notification dropdown with dismiss |
| `lib/job-sources/index.ts` | Parallel job source aggregation with dedup |
| `store/index.ts` | Zustand state (search history, UI, toasts) |
| `types/index.ts` | All TypeScript interfaces |
| `migrations/` | Database schema (11 SQL files) |
| `proxy.ts` | Session refresh middleware for SSR routes |

## Tech Details

- **Database**: PostgreSQL via InsForge. Tables: profiles, jobs, applications, application_events, notifications, agent_runs, agent_logs
- **Auth**: JWT with httpOnly refresh cookies. Access token in non-httpOnly cookie for SSR
- **Storage**: Private `resumes` bucket with path-based RLS (`{user_id}/resume.pdf`)
- **AI**: Gemini via OpenAI SDK with custom baseURL. Models: `gemini-2.5-pro` (extraction), `gemini-2.5-flash` (scoring, research, cover letters)
- **State**: Zustand with localStorage persistence (search history, UI state)

## Critical Patterns

- **Server Actions** (`"use server"`) for form mutations — requireUser() outside try/catch
- **API Routes** for complex reads — check auth at top, consistent `{success, data?, error?}` response
- **Fallback everywhere** — AI scoring has keyword fallback, company research has fallback dossier, notifications degrade gracefully
- **Parallel execution** — `Promise.allSettled` for job sources so one failure doesn't block others

## Known Pitfalls

1. **pdf-parse** must be `require("pdf-parse/lib/pdf-parse.js")` (not ESM import) — index.js debug mode reads test files on require
2. **Gemini free tier** has ~60 req/min limit — all AI features have fallbacks for 429 errors
3. **InsForge storage** has no upsert — always `remove()` then `upload()`
4. **Database inserts** require array: `insert([{...}])` not `insert({...})`
5. **Tailwind v4** — configured via PostCSS, no `tailwind.config.js`
6. **Next.js 16** — some APIs differ from v14/15, check docs before assuming

## Current Status

All core features implemented and functional. MVP ready for use. See [ROADMAP.md](../../ROADMAP.md) for planned improvements.
