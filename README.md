# 🦋 Morpho

**AI-powered job search assistant** — finds roles across 9+ job boards, scores them against your profile, researches companies, and generates cover letters.

![Morpho Screenshot]()

> Built with Next.js 16, InsForge BaaS, and Gemini AI.

## Features

- 🔍 **Multi-source job search** — Queries 9 job boards in parallel (LinkedIn, RemoteOK, Arbeitnow, and more)
- 🎯 **AI job scoring** — Each job is scored 0-100 against your profile with detailed match reasons
- 🏢 **Company research** — Automated web scraping + AI synthesis of company culture, tech stack, and interview prep
- ✍️ **Cover letter generation** — Tailored cover letters with tone selection (Professional, Conversational, Enthusiastic, Concise)
- 📋 **Application tracking** — Pipeline management with status tracking (Applied → Interview → Offer → Rejected)
- 📊 **Dashboard & analytics** — Match distribution, activity charts, application funnel
- 📄 **Resume management** — Upload, AI extract profile data, generate polished PDF
- 🔔 **Notifications** — Real-time updates for new matches and application changes
- 🌙 **Dark mode** — Light/dark/system theme with smooth transitions

## Quick Start

```bash
# Clone the repository
git clone <repository-url>
cd morpho

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS |
| **BaaS** | InsForge (PostgreSQL, Auth, Storage) |
| **AI** | Gemini 2.5 via OpenAI-compatible endpoint |
| **State** | Zustand |
| **Charts** | Recharts |
| **E2E Tests** | Playwright |
| **Unit Tests** | Vitest + Testing Library |

## Documentation

```
docs/
├── project/
│   ├── PROJECT_OVERVIEW.md    # Problem, solution, goals
│   ├── FEATURE_LIST.md        # Every feature with status
│   └── REQUIREMENTS.md        # Functional & non-functional reqs
├── architecture/
│   ├── SYSTEM_ARCHITECTURE.md  # System design with diagrams
│   ├── DATABASE_DESIGN.md      # ERD, tables, indexes, RLS
│   ├── API_ARCHITECTURE.md     # Route map and auth flow
│   └── ARCHITECTURE_DECISIONS.md # ADRs
├── development/
│   ├── PROJECT_STRUCTURE.md    # File organization
│   ├── TECH_STACK.md           # Technologies with versions
│   ├── DEVELOPMENT_GUIDE.md    # Setup and workflow
│   ├── CONFIGURATION.md        # Environment variables
│   └── TROUBLESHOOTING.md      # Common issues and fixes
├── testing/
│   └── TEST_PLAN.md            # Test strategy
└── deployment/
    └── DEPLOYMENT.md           # Build and deploy

ai/
├── AI_CONTEXT.md               # Read this before coding
├── AI_RULES.md                 # Coding conventions
├── AI_WORKFLOW.md              # AI development process
└── PROMPT_HISTORY.md           # Major prompts used
```

## Development

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm test             # Run unit tests
npm run test:e2e     # Run E2E tests
npm run lint         # Run linter
```

## Environment Variables

See [CONFIGURATION.md](docs/development/CONFIGURATION.md) for a full reference.

Key variables:
- `NEXT_PUBLIC_INSFORGE_URL` — InsForge backend URL
- `NEXT_PUBLIC_INSFORGE_ANON_KEY` — InsForge public key
- `GEMINI_API_KEY` — Google Gemini API key (required for AI features)

## Architecture

```mermaid
graph LR
    subgraph Client
        RC[React Components]
    end
    subgraph Server[Next.js Server]
        API[API Routes]
        SA[Server Actions]
    end
    subgraph BaaS
        DB[(PostgreSQL)]
        Auth[Auth]
        STOR[Storage]
    end
    subgraph External
        JS[9 Job Sources]
        AI[Gemini API]
    end
    RC --> API
    RC --> SA
    API --> BaaS
    API --> JS
    API --> AI
    SA --> BaaS
```

## License

[MIT](LICENSE)
