# System Architecture

## Overview

Morpho follows a **monolithic Next.js App Router** architecture with a **Backend-as-a-Service (InsForge)** for infrastructure. The frontend and API routes are co-located in the Next.js server, while the database, auth, storage, and realtime features are provided by InsForge.

```mermaid
graph TB
    subgraph Client["Browser"]
        LC[Next.js Client Components]
        Store[Zustand Store]
    end
    
    subgraph Server["Next.js Server"]
        RC[React Server Components]
        AR[API Route Handlers]
        SA[Server Actions]
        Proxy[Middleware / Proxy]
    end
    
    subgraph BaaS["InsForge BaaS"]
        DB[(PostgreSQL)]
        Auth[Auth Service]
        StoreS[File Storage]
        RT[Realtime]
    end
    
    subgraph External["External Services"]
        JS1[Arbeitnow]
        JS2[RemoteOK]
        JS3[Jobicy]
        JS4[Himalayas]
        JS5[Remotive]
        JS6[LinkedIn]
        JS7[AI Dev Jobs]
        JS8[JobDataLake]
        JS9[Adzuna]
        AI[Gemini API]
        BB[Browserbase]
        PH[PostHog Analytics]
    end
    
    LC -->|fetch / API calls| AR
    RC -->|Server-side DB queries| BaaS
    SA -->|Server Actions| BaaS
    AR -->|Auth check| Auth
    AR -->|CRUD| DB
    AR -->|File ops| StoreS
    AR -->|AI calls| AI
    AR -->|Scraping| BB
    AR -->|Job search| JS1
    AR -->|Job search| JS2
    AR -->|Job search| JS3
    AR -->|Job search| JS4
    AR -->|Job search| JS5
    AR -->|Job search| JS6
    AR -->|Job search| JS7
    AR -->|Job search| JS8
    AR -->|Job search| JS9
    LC -->|Analytics| PH
    Proxy -->|Session refresh| Auth
    Store -->|Persisted state| localStorage
```

## Architecture Decisions

### Why Next.js App Router?
- **Server Components** reduce client-side JavaScript for data-heavy pages like the dashboard
- **API Routes** co-located with pages simplifies deployment (single server)
- **Server Actions** provide direct database mutation without REST boilerplate
- **React Server Components** enable streaming and progressive loading

### Why InsForge?
- Provides **PostgreSQL**, **auth**, **file storage**, **functions**, and **realtime** in one platform
- Replaces Supabase/Firebase with a simpler, open-source alternative
- Built-in RLS for per-user data isolation
- SSR-compatible SDK with cookie-based session management

### Why Gemini via OpenAI-compatible endpoint?
- Unified OpenAI SDK interface across all AI features (scoring, extraction, cover letters, research)
- Gemini 2.5 models provide strong performance at competitive pricing
- Easy to swap providers by changing baseURL and API key

## Data Flow: Job Search

```mermaid
sequenceDiagram
    participant U as User
    participant C as Client
    participant API as API Route
    participant AI as Gemini
    participant DB as Database
    participant JS as Job Sources
    
    U->>C: Enter job title + location
    C->>API: POST /api/agent/find
    API->>DB: Create agent_run (running)
    API->>DB: Fetch user profile
    par Search Sources
        JS-->>API: Job listings (parallel)
    end
    API->>API: Deduplicate results
    API->>AI: POST chat completions (score jobs)
    AI-->>API: Scored results
    API->>DB: Insert scored jobs
    API->>DB: Update agent_run (completed)
    API-->>C: { jobs, successMessage }
    C-->>U: Display scored job list
```

## Data Flow: Profile Extraction

```mermaid
sequenceDiagram
    participant U as User
    participant C as Client Component
    participant SA as Server Action
    participant S as Storage
    participant P as pdf-parse
    participant AI as Gemini
    
    U->>C: Upload PDF resume
    C->>SA: uploadResume(formData)
    SA->>S: Upload PDF
    SA-->>C: Success
    U->>C: Click "Extract Profile"
    C->>SA: extractProfile()
    SA->>S: Download PDF
    S-->>SA: File blob
    SA->>P: Parse PDF text
    P-->>SA: Extracted text
    SA->>AI: Extract structured data
    AI-->>SA: JSON profile
    SA-->>C: ExtractedProfile
    C->>C: Apply extracted data to form
```

## Security Architecture

- **Authentication**: JWT-based with httpOnly refresh cookies
- **Authorization**: RLS policies on database tables scoped to `user_id`
- **Storage**: Private bucket with per-user path prefix (`{user_id}/`)
- **API Routes**: Every route checks `getCurrentUser()` before serving data
- **CSRF**: CSRF token exchange on auth operations
- **Secrets**: API keys in `.env.local`, never committed
