# Architecture Decisions (ADRs)

## ADR-001: Use Next.js App Router over Pages Router

**Status**: Accepted  
**Date**: June 2026

**Context**: Need a React framework with SSR, API routes, and file-based routing.

**Decision**: Use Next.js 16 with App Router.

**Alternatives considered**:
- **Pages Router**: Simpler but lacks React Server Components and layout nesting
- **Remix**: Good data loading but smaller ecosystem
- **Vite + React Router**: No built-in SSR

**Trade-offs**:
- (+) Server Components reduce client JS bundle
- (+) Co-located API routes simplify deployment
- (+) Streaming and progressive loading
- (-) Learning curve for Server Components vs pages
- (-) Some patterns still maturing

---

## ADR-002: Use InsForge as Backend-as-a-Service

**Status**: Accepted  
**Date**: June 2026

**Context**: Need database, authentication, file storage, and realtime capabilities without managing infrastructure.

**Decision**: Use InsForge BaaS with PostgreSQL, built-in auth, and file storage.

**Alternatives considered**:
- **Supabase**: More mature but more complex, higher cost at scale
- **Firebase**: Google ecosystem lock-in, limited querying
- **Custom backend (Express/Postgres)**: Full control but high ops overhead

**Trade-offs**:
- (+) Single platform for DB, auth, storage
- (+) RLS for row-level security
- (+) SSR SDK with cookie-based sessions
- (-) Newer platform with smaller community
- (-) Some API differences from Supabase

---

## ADR-003: Use Gemini via OpenAI-Compatible Endpoint

**Status**: Accepted  
**Date**: June 2026

**Context**: Need AI for profile extraction, job scoring, company research, and cover letter generation.

**Decision**: Use Gemini models via Google's OpenAI-compatible endpoint with the OpenAI SDK.

**Alternatives considered**:
- **OpenAI API**: More expensive, requires separate billing
- **Anthropic Claude**: Strong but higher latency
- **InsForge AI (OpenRouter)**: Available but adds latency through proxy

**Trade-offs**:
- (+) Unified OpenAI SDK interface across all features
- (+) Competitive pricing (Gemini 2.5 Flash is very affordable)
- (+) Easy to swap providers (just change baseURL + API key)
- (-) Gemini free tier has low quotas
- (-) Response format differences from native OpenAI
- (-) 429 rate limits common on free tier

---

## ADR-004: Use Promise.allSettled for Job Source Aggregation

**Status**: Accepted  
**Date**: June 2026

**Context**: Need to query 9+ job APIs in parallel without one failure blocking others.

**Decision**: Use `Promise.allSettled` instead of `Promise.all`.

**Alternatives considered**:
- **Promise.all**: Fastest but one failure kills all results
- **Sequential**: Slow but deterministic
- **Individual try/catch per source**: Verbose boilerplate

**Trade-offs**:
- (+) One failing source doesn't block others
- (+) Can report per-source error counts
- (-) Slightly slower than Promise.all (waits for all to settle)
- (-) Need to handle both fulfilled and rejected cases

---

## ADR-005: Keep Storage Private with Path-Based Auth

**Status**: Accepted  
**Date**: June 2026

**Context**: Resume PDFs contain sensitive personal data and must be user-isolated.

**Decision**: Use private storage bucket with RLS policies based on path prefix (`{user_id}/`).

**Alternatives considered**:
- **Public bucket**: Simple but insecure
- **Pre-signed URLs**: More complex, expiration management
- **Server proxy**: Extra bandwidth cost

**Trade-offs**:
- (+) User isolation without complex ACL management
- (+) Download goes through authenticated API when needed
- (+) Storage path matches user ID for simple lookup
- (-) Requires server-side download for display
- (-) Can't use direct CDN URLs

---

## ADR-006: Fallback Scoring When AI Unavailable

**Status**: Accepted  
**Date**: June 2026

**Context**: AI job scoring is core to the value prop, but Gemini has rate limits and quota issues.

**Decision**: Implement a keyword-based fallback scorer that runs when AI is unavailable.

**Alternatives considered**:
- **Fail with error**: Poor UX, blocks the entire search
- **Queue for async scoring**: Complex infrastructure
- **Cache previous AI scores**: Doesn't help for new jobs

**Trade-offs**:
- (+) Search always works, even during AI outages
- (+) Still provides useful (if less accurate) scores
- (+) Graceful degradation pattern for all AI features
- (-) Keyword scoring is less accurate than AI
- (-) Two code paths to maintain
