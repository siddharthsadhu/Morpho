# AI Context for Morpho

> If you only read one file before modifying this project, read this.

## Project Identity

- **Name**: Morpho
- **What it does**: AI-powered job search assistant that aggregates jobs from 9+ sources, scores them against your profile, researches companies, generates cover letters, and tracks applications.
- **Stack**: Next.js 16 (App Router) + InsForge BaaS (PostgreSQL, Auth, Storage) + Tailwind CSS + Gemini AI
- **Current state**: Functional MVP with all core features implemented. Landing page + auth + profile + search + dashboard + applications + notifications.

## Key Architecture Rules

1. **No direct database access from client components** — Use API routes or Server Actions
2. **Server Actions** for form mutations (profile save, upload, extract)
3. **API Routes** for complex read operations (job search, filtering, notifications)
4. **Proxy middleware** (`proxy.ts`) handles session refresh for protected routes
5. **All routes require auth** — check `getCurrentUser()` at the top
6. **InsForge SDK** is used via `@insforge/sdk/ssr` for serverside and `@insforge/sdk` for clientside

## AI Integration

- **Gemini API** via OpenAI-compatible endpoint (`https://generativelanguage.googleapis.com/v1beta/openai/`)
- API key stored as `GEMINI_API_KEY` in `.env.local`
- Uses OpenAI SDK (`openai` npm package) with custom baseURL
- Models: `gemini-2.5-pro` for profile extraction, `gemini-2.5-flash` for scoring/research/cover-letters
- **Always have a fallback** for when AI is unavailable (keyword scoring, fallback dossiers)

## Important Conventions

- **No hardcoded colors** — Always use theme CSS variables (`text-text-primary`, `bg-surface`, `border-border`)
- **Tailwind CSS utility classes only** — No custom CSS files
- **Database columns** use `snake_case`, TypeScript uses `camelCase`
- **File structure**: Components in `components/{domain}/`, pages in `app/{route}/`, API in `app/api/{resource}/`
- **Response format**: API routes return `{ success, data?, error? }`

## Files You Should Read Before Editing

| File | Why |
|------|-----|
| `docs/project/PROJECT_OVERVIEW.md` | Full project context |
| `docs/architecture/SYSTEM_ARCHITECTURE.md` | How everything connects |
| `docs/development/PROJECT_STRUCTURE.md` | File organization |
| `docs/development/TECH_STACK.md` | Technologies used |
| `docs/ai/AI_RULES.md` | Coding rules for AI agents |
| `actions/profile.ts` | Server Actions pattern |
| `app/api/notifications/route.ts` | API Route pattern |
| `components/layout/Navbar.tsx` | Client component pattern |

## Common Pitfalls

- **pdf-parse** must be imported as `require("pdf-parse/lib/pdf-parse.js")` to avoid debug mode crash
- **Gemini free tier** has low quotas — use fallbacks for AI features
- **InsForge storage** has no upsert — remove before upload
- **Database inserts** require array format: `insert([{...}])`
- **Storage URLs** saved as storage path (not public URL) — download via authenticated API
