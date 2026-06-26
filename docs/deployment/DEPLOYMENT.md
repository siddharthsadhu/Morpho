# Deployment

## Prerequisites

- **Node.js** >= 18
- **InsForge CLI** (`npx @insforge/cli`) for backend management
- **Vercel account** (recommended deployment target)

## Build

```bash
# Production build
npm run build

# The build output goes to .next/
```

## Deploy to Vercel

### Option 1: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### Option 2: Vercel Dashboard

1. Push code to GitHub
2. Go to https://vercel.com and import the repository
3. Configure environment variables in Vercel dashboard
4. Deploy

## Environment Variables in Production

Set these in your deployment platform:

```bash
NEXT_PUBLIC_INSFORGE_URL=https://8mx7urwj.us-east.insforge.app
NEXT_PUBLIC_INSFORGE_ANON_KEY=...
GEMINI_API_KEY=...
JOBDATALAKE_API_KEY=...
NEXT_PUBLIC_POSTHOG_KEY=...
NEXT_PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com
```

> ⚠️ DO NOT commit `.env.local` to version control. Add it to `.gitignore`.

## Database Migrations

Run migrations against the InsForge PostgreSQL database:

```bash
npx @insforge/cli db migrate
```

This applies any pending SQL files from the `migrations/` directory.

## Rollback

```bash
# Build the previous version
git checkout <previous-commit>
npm install
npm run build

# Deploy the previous build
vercel --prod
```

## Monitoring

- **PostHog** (if configured): User analytics, feature usage, errors
- **Vercel Dashboard**: Deployment logs, serverless function metrics
- **InsForge Dashboard**: Database performance, storage usage

## CI/CD Pipeline (Recommended)

```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm run lint
      - run: npx tsc --noEmit
      - run: npm test
      - run: npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

## Troubleshooting Deployments

- **Build fails**: Check `npm run build` locally first
- **API returns 401**: Verify `NEXT_PUBLIC_INSFORGE_URL` and `NEXT_PUBLIC_INSFORGE_ANON_KEY` are set
- **AI features fail**: Verify `GEMINI_API_KEY` is set and has quota
- **Storage uploads fail**: Check InsForge storage bucket configuration
