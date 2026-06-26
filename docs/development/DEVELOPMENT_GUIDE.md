# Development Guide

## Prerequisites

- **Node.js** >= 18 (recommended: 22+)
- **npm** (shipped with Node.js)
- **Git** (for version control)

## Quick Start

```bash
# 1. Clone the repository
git clone <repository-url>
cd morpho

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your keys (see Configuration section)

# 4. Start development server
npm run dev

# 5. Open in browser
# http://localhost:3000
```

## Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run Vitest unit tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run test:e2e` | Run Playwright E2E tests |
| `npm run test:e2e:ui` | Run E2E tests with UI mode |

## Environment Variables

See [CONFIGURATION.md](./CONFIGURATION.md) for a full list.

## Project Conventions

### Component Structure
- Each component is a single file with the same name as the export
- Client components use `"use client"` directive
- Server components (default) are used where possible for data fetching
- Components are organized by domain in `components/`

### API Routes
- Located in `app/api/{resource}/route.ts`
- Named exports: `GET`, `POST`, `PATCH`, `DELETE`
- Authentication check at the top of every route
- Consistent `{ success, data?, error? }` response format

### Server Actions
- Located in `actions/` directory
- Exported functions with `"use server"` directive
- `requireUser()` must be outside try/catch (handles redirect)
- Return `{ success, error? }` or `{ success, data }`

### Styling
- Tailwind CSS utility classes only (no custom CSS files)
- Theme-aware variables: `text-text-primary`, `bg-surface`, `border-border`
- No hardcoded color hex values

### Data Flow
1. Server Components fetch data with SSR client
2. Client Components fetch via API routes or use Server Actions
3. Zustand store for client-side state (search history, UI state)
4. No direct database access from client components

## Branching Workflow

```bash
# Create a feature branch
git checkout -b feat/your-feature

# Make changes and commit
git add .
git commit -m "feat: description of change"

# Push and create PR
git push origin feat/your-feature
```

## Debugging Tips

- Check server console for `[actions/...]` and `[api/...]` log prefixes
- API errors are logged with `console.error` in the catch block
- Use `console.warn` for degraded behavior (e.g., fallback scoring)
- Enable InsForge SDK debug mode by passing `debug: true` to client config
- Check `.env.local` for missing API keys if AI features fail

## Architecture Decisions

See [ARCHITECTURE_DECISIONS.md](../architecture/ARCHITECTURE_DECISIONS.md) for the rationale behind key technology choices.
