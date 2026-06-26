# AI Coding Rules

## Code Style

- **TypeScript** everywhere — no plain JavaScript
- **ESLint** with Next.js config — run `npm run lint` before committing
- **No `any` types** — use proper types or `unknown` with type guards
- **No `!` non-null assertions** unless the value is guaranteed to exist
- **Named exports** preferred over default exports

## File Structure Rules

```
components/{domain}/{ComponentName}.tsx
app/{route}/page.tsx          — Pages
app/api/{resource}/route.ts   — API routes
actions/{domain}.ts           — Server Actions
lib/{service}.ts              — Utilities and services
docs/{category}/{FILE}.md     — Documentation
__tests__/components/         — Component tests
```

## Naming Rules

- **Components**: PascalCase (`NotificationCenter`)
- **Functions/variables**: camelCase (`getCurrentUser`, `matchScore`)
- **Files**: kebab-case (`job-details-client.tsx`)
- **Database columns**: snake_case (`match_score`, `is_read`)
- **API routes**: kebab-case (`/api/cover-letter/generate`)

## Libraries Allowed

- `react`, `react-dom` — UI
- `next` — Framework
- `@insforge/sdk` — BaaS client
- `openai` — AI integration
- `tailwindcss` — Styling
- `motion/react` — Animations
- `lucide-react` — Icons
- `recharts` — Charts
- `zustand` — State management
- `zod` — Validation
- `next-themes` — Theme switching
- `cmdk` — Command palette
- `sonner` — Toasts
- `@react-pdf/renderer` — PDF generation
- `pdf-parse` — PDF text extraction
- `posthog-js`, `posthog-node` — Analytics
- `@browserbasehq/stagehand` — Web scraping

## Forbidden Patterns

- ❌ Hardcoded color hex values — Use CSS variables
- ❌ Direct database access from client components
- ❌ `process.env` access on client side (use `NEXT_PUBLIC_` prefix)
- ❌ `INSERT INTO` without array wrapper: `insert([{...}])` not `insert({...})`
- ❌ Try/catch without handling `NEXT_REDIRECT` for `requireUser()`

## Theme Variables

Always use these CSS variables instead of hardcoded colors:

```
text-text-primary      # Main text color
text-text-secondary    # Secondary text
text-text-muted       # Muted text
text-accent           # Primary accent
text-error            # Error text
text-success          # Success text
text-warning          # Warning text
text-info             # Info text

bg-surface            # Card/surface background
bg-surface-secondary  # Secondary surface
bg-background         # Page background
bg-accent             # Accent background
bg-error              # Error background

border-border         # Border color

accent-foreground     # Text on accent bg
error-foreground      # Text on error bg
```

## API Route Pattern

```typescript
export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "..." }, { status: 401 });
    
    // ... logic ...
    
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("[prefix]", error);
    return NextResponse.json({ success: false, error: "..." }, { status: 500 });
  }
}
```

## Server Action Pattern

```typescript
"use server";

export async function myAction(): Promise<{ success: boolean; error?: string }> {
  const user = await requireUser(); // MUST be outside try/catch
  
  try {
    // ... logic ...
    return { success: true };
  } catch (error) {
    console.error("[actions/domain]", error);
    return { success: false, error: "..." };
  }
}
```
