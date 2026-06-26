# API Architecture

## Overview

Morpho uses **Next.js API Route Handlers** (App Router) for backend endpoints. All routes are co-located in `app/api/` and follow REST conventions. Authentication is handled via the InsForge SSR SDK with JWT access tokens in cookies.

## Route Map

### Authentication

| Method | Path | Purpose | Auth |
|--------|------|---------|------|
| GET | `/api/auth/logout` | Sign out and clear cookies | No |
| POST | `/api/auth/refresh` | Refresh access token | No |
| GET | `/api/auth/oauth/:provider` | Initiate OAuth flow | No |

### Jobs

| Method | Path | Purpose | Auth |
|--------|------|---------|------|
| GET | `/api/jobs` | List/filter/search user's jobs | Yes |
| GET | `/api/jobs/:id` | Get job details | Yes |

### Agent (Job Search)

| Method | Path | Purpose | Auth |
|--------|------|---------|------|
| POST | `/api/agent/find` | Search all job sources + AI score | Yes |
| POST | `/api/agent/research` | Research company for a job | Yes |

### Applications

| Method | Path | Purpose | Auth |
|--------|------|---------|------|
| GET | `/api/applications` | List user's applications | Yes |
| POST | `/api/applications` | Create application | Yes |
| GET | `/api/applications/:id` | Get application details | Yes |
| PATCH | `/api/applications/:id` | Update application status | Yes |
| GET | `/api/applications/:id/events` | Get application event history | Yes |

### Cover Letters

| Method | Path | Purpose | Auth |
|--------|------|---------|------|
| POST | `/api/cover-letter/generate` | Generate cover letter | Yes |
| POST | `/api/cover-letter/save` | Save cover letter to job record | Yes |
| GET | `/api/cover-letter/download` | Download cover letter as PDF | Yes |

### Resume

| Method | Path | Purpose | Auth |
|--------|------|---------|------|
| GET | `/api/resume/download` | Download stored resume PDF | Yes |
| POST | `/api/resume/generate` | Generate polished resume PDF | Yes |

### Notifications

| Method | Path | Purpose | Auth |
|--------|------|---------|------|
| GET | `/api/notifications` | List user's notifications | Yes |
| PATCH | `/api/notifications` | Mark notifications as read | Yes |
| DELETE | `/api/notifications?id=` | Dismiss specific notification | Yes |

## Authentication Flow

```mermaid
sequenceDiagram
    participant C as Client
    participant N as Next.js
    participant I as InsForge
    
    C->>N: POST /api/auth/sessions (login)
    N->>I: Sign in with credentials
    I-->>N: { accessToken, refreshToken, user }
    N-->>C: Set httpOnly refresh cookie
    Note over N,C: Access token also stored in non-httpOnly cookie for SSR
    
    C->>N: GET /api/jobs (API call)
    N->>N: Read access token from cookie
    N->>I: Forward request with Bearer token
    I-->>N: Data or 401
    N-->>C: Response
    
    Note over C,N: If 401, SDK auto-refreshes via /api/auth/refresh
```

## Error Handling Pattern

All API routes follow a consistent error handling pattern:

```typescript
export async function GET(req: NextRequest) {
  try {
    // 1. Authentication check
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "..." }, { status: 401 });

    // 2. Business logic
    const data = await fetchData(user.id);
    
    // 3. Success response
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("[route]", error);
    return NextResponse.json(
      { success: false, error: "User-friendly message" },
      { status: 500 }
    );
  }
}
```

## Server Actions

In addition to API routes, Morpho uses **Next.js Server Actions** (marked with `"use server"`) for:

- `saveProfile(data)` — Save form data to profiles table
- `uploadResume(formData)` — Upload PDF to storage
- `extractProfile()` — Download PDF, parse, and AI-extract profile data

Server Actions provide direct database mutation without creating REST endpoints, simplifying form submissions and state management.

## Proxy / Middleware

A `proxy.ts` middleware runs on protected routes (`/dashboard/*`, `/profile/*`, `/find-jobs/*`) and refreshes the auth session before the page renders. This ensures SSR pages always have a valid access token.

```typescript
// proxy.ts handles session refresh for SSR routes
export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*", "/find-jobs/:path*"],
};
```
