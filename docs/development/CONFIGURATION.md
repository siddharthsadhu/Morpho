# Configuration

## Environment Variables

Create a `.env.local` file in the project root with the following variables:

```bash
# Required — InsForge BaaS
NEXT_PUBLIC_INSFORGE_URL=https://8mx7urwj.us-east.insforge.app
NEXT_PUBLIC_INSFORGE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...

# Required — AI (Gemini via OpenAI-compatible endpoint)
GEMINI_API_KEY=your_gemini_api_key_here

# Optional — Job source APIs
JOBDATALAKE_API_KEY=jdl_your_key_here

# Optional — Analytics (PostHog)
NEXT_PUBLIC_POSTHOG_KEY=phc_your_key_here
NEXT_PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com
```

## Variable Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_INSFORGE_URL` | ✅ | InsForge project API base URL |
| `NEXT_PUBLIC_INSFORGE_ANON_KEY` | ✅ | InsForge anonymous (public) API key |
| `GEMINI_API_KEY` | ✅ | Google Gemini API key for AI features |
| `JOBDATALAKE_API_KEY` | ❌ | API key for JobDataLake source (free tier available) |
| `NEXT_PUBLIC_POSTHOG_KEY` | ❌ | PostHog project API key for analytics |
| `NEXT_PUBLIC_POSTHOG_HOST` | ❌ | PostHog API host URL |

## API Keys Setup

### Gemini API Key
1. Go to https://aistudio.google.com/app/apikey
2. Click "Create API Key"
3. Copy the key and add it to `.env.local` as `GEMINI_API_KEY`

> ⚠️ The free tier has limited quotas (~60 requests/min for Flash models). If you exceed the quota, all AI features will return 429 errors. Enable billing in Google Cloud Console for higher limits.

### JobDataLake API Key (Optional)
1. Go to https://jobdatalake.com
2. Sign up for a free API key
3. Add it as `JOBDATALAKE_API_KEY` in `.env.local`

Without this key, Morpho still searches 8 other job sources.

### PostHog (Optional)
1. Create a project at https://app.posthog.com
2. Get the project API key from Project Settings
3. Add it as `NEXT_PUBLIC_POSTHOG_KEY`

## Next.js Configuration

The `next.config.ts` file contains minimal configuration:

```typescript
const nextConfig: NextConfig = {
  compress: true,          // Enable compression
  poweredByHeader: false,  // Remove X-Powered-By header
};
```

## TypeScript Configuration

`tsconfig.json` uses strict mode with path aliases:
- `@/` → `./*` (e.g., `import { ... } from "@/lib/auth"`)

## InsForge Configuration

InsForge backend is configured via CLI:
```bash
npx @insforge/cli secrets list     # View configured secrets
npx @insforge/cli db migrate       # Run pending migrations
```
