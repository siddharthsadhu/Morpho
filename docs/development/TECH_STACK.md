# Tech Stack

## Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.2.7 | React framework with App Router |
| React | 19.2.4 | UI library |
| TypeScript | ^5 | Type safety |
| Tailwind CSS | ^4 (PostCSS) | Utility-first CSS |
| motion/react | ^12.41.0 | Animations (Framer Motion successor) |
| lucide-react | ^1.17.0 | Icon library |
| recharts | ^3.8.1 | Charts for dashboard |
| cmdk | ^1.1.1 | Command palette |
| zustand | ^5.0.14 | State management |
| sonner | ^2.0.7 | Toast notifications |
| next-themes | ^0.4.6 | Theme (dark/light) management |
| zod | ^4.4.3 | Schema validation |

## Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js API Routes | 16.2.7 | Server-side API handlers |
| Next.js Server Actions | 16.2.7 | Form mutations |
| InsForge SDK | ^1.3.1 | BaaS client (database, auth, storage) |
| OpenAI SDK | ^6.42.0 | AI integration (via Gemini endpoint) |
| @react-pdf/renderer | ^4.5.1 | PDF generation (resumes, cover letters) |
| pdf-parse | ^1.1.1 | PDF text extraction |

## Backend-as-a-Service (InsForge)

| Service | Usage |
|---------|-------|
| **PostgreSQL Database** | All application data (profiles, jobs, applications, notifications) |
| **Authentication** | Email/password login, OAuth (Google, GitHub), session management |
| **File Storage** | Resume PDF uploads with RLS protection |
| **Edge Functions** | (Available for future use) |
| **Realtime** | (Available for future use) |

## AI & Machine Learning

| Service | Purpose |
|---------|---------|
| **Gemini 2.5 Pro** (via OpenAI-compatible endpoint) | Resume profile extraction (high precision) |
| **Gemini 2.5 Flash** (fallback) | Job scoring, company research synthesis, cover letter generation |
| **Browserbase** + **Stagehand** | Automated company website scraping for research |

## External Job Sources

| Source | Integration Type | API Key Required |
|--------|-----------------|-----------------|
| Arbeitnow | HTTP API | No |
| RemoteOK | HTTP API | No |
| Jobicy | HTTP API | No |
| Himalayas | HTTP API | No |
| Remotive | HTTP API | No |
| LinkedIn (RSS) | Scraping | No |
| AI Dev Jobs | HTTP API | No |
| JobDataLake | HTTP API | Yes (`JOBDATALAKE_API_KEY`) |
| Adzuna | HTTP API | No |

## Analytics

| Service | Purpose |
|---------|---------|
| **PostHog** | Product analytics, event tracking, user identification |

## Development & Testing

| Tool | Version | Purpose |
|------|---------|---------|
| Node.js | ^22 | Runtime |
| Vitest | ^4.1.9 | Unit testing |
| Testing Library | ^16 | React component testing |
| Playwright | ^1.61.1 | E2E testing |
| ESLint | ^9 | Linting |
| TypeScript | ^5 | Type checking |

## Build & Deployment

| Tool | Purpose |
|------|---------|
| Next.js build | Production build |
| Vercel (target) | Deployment platform |
| Docker (optional) | Containerized deployment |

## Architecture Diagram

```mermaid
graph LR
    subgraph Frontend["Frontend (Next.js)"]
        RC[React Components]
        SC[Server Components]
        API[API Routes]
        SA[Server Actions]
    end
    
    subgraph Styling["Styling & UI"]
        TW[Tailwind CSS]
        M[motion/react]
        LI[Lucide Icons]
        RC2[Recharts]
    end
    
    subgraph Backend["Backend Infrastructure"]
        IF[InsForge BaaS]
        DB[(PostgreSQL)]
        AUTH[Auth]
        STOR[Storage]
    end
    
    subgraph AI["AI Layer"]
        GE[Gemini API]
    end
    
    subgraph External["External"]
        JS[9 Job Sources]
        BB[Browserbase]
        PH[PostHog]
    end
    
    RC --> API
    SC --> SA
    SA --> IF
    API --> IF
    API --> GE
    API --> JS
    API --> BB
    RC --> PH
```
