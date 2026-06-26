# Prompt History

> Major prompts used to build Morpho. This serves as a record for future AI agents to understand the project's origin.

| # | Prompt | Agent | Purpose | Date |
|---|--------|-------|---------|------|
| 1 | "Create a Next.js job search app with InsForge backend..." | Codebuff | Initial project scaffold | June 2026 |
| 2 | "Add resume upload and AI profile extraction from PDF..." | Codebuff | Profile extraction feature | June 2026 |
| 3 | "Build a multi-source job search that queries 9 job boards in parallel..." | Codebuff | Job aggregation system | June 2026 |
| 4 | "Add AI-powered job scoring with fallback keyword matching..." | Codebuff | Job scoring system | June 2026 |
| 5 | "Create company research pipeline with web scraping and AI synthesis..." | Codebuff | Company research | June 2026 |
| 6 | "Add cover letter generation with tone selection and PDF download..." | Codebuff | Cover letter feature | June 2026 |
| 7 | "Build application tracking with status pipeline and event history..." | Codebuff | Application tracking | June 2026 |
| 8 | "Create dashboard with analytics charts using Recharts..." | Codebuff | Dashboard | June 2026 |
| 9 | "Add notification system with bell icon, dropdown, and mark read..." | Codebuff | Notifications | June 2026 |
| 10 | "Switch from OpenAI to Gemini API via OpenAI-compatible endpoint..." | Codebuff | AI provider migration | June 2026 |
| 11 | "Add landing page with Hero, Features, HowItWorks sections..." | Codebuff | Marketing page | June 2026 |
| 12 | "Generate comprehensive documentation following docs-as-code approach..." | Codebuff | Documentation generation | June 2026 |

## Key Decisions Made by AI

- **Job source aggregation**: Used `Promise.allSettled` for parallel execution with graceful degradation
- **Deduplication**: By normalized (title + company) combination
- **AI fallback**: Keyword-based scoring when Gemini is unavailable (rate limited, quota exhausted)
- **Storage pattern**: Private bucket with user-prefixed paths (`{user_id}/resume.pdf`)
- **Error handling**: Graceful degradation everywhere — degraded experience over crashing
- **RLS**: Path-based storage policies using `string_to_array(key, '/')` for user isolation
