# Test Plan

## Testing Strategy

Morpho uses a three-tier testing approach:

```
┌─────────────────────────┐
│   E2E Tests (Playwright)│  Critical user flows
├─────────────────────────┤
│  Component Tests (Vitest)│  UI components in isolation
├─────────────────────────┤
│   TypeScript (tsc)      │  Compile-time type safety
└─────────────────────────┘
```

## Unit Tests (Vitest)

### Running Tests

```bash
npm test              # Run all tests
npm run test:watch    # Watch mode
npm run test:coverage # With coverage report
```

### Test Files

Located in `__tests__/components/`:

| File | Tests |
|------|-------|
| `AnimatedCheckbox.test.tsx` | AnimatedCheckbox component rendering and interaction |
| `BottomNav.test.tsx` | BottomNav navigation items and active states |
| `Button.test.tsx` | Button variants, disabled state, click handling |
| `CommandPalette.test.tsx` | Command palette open/close, search, navigation |
| `ErrorBoundary.test.tsx` | Error boundary catch and fallback UI |
| `LoginCard.test.tsx` | Login form rendering and submission |
| `Logo.test.tsx` | Logo component rendering |
| `Modal.test.tsx` | Modal open/close, overlay click, escape key |
| `Navbar.test.tsx` | Navbar navigation links, auth state, theme toggle |
| `Skeleton.test.tsx` | Skeleton component variants |
| `ThemeToggle.test.tsx` | Theme toggle click behavior |
| `Toast.test.tsx` | Toast notification rendering |
| `Toggle.test.tsx` | Toggle component states |
| `Tooltip.test.tsx` | Tooltip show/hide behavior |
| `edge-cases.test.tsx` | Edge cases for multiple components |

### Mock Setup

The test setup (`__tests__/setup.tsx`) mocks:
- `next/navigation` (useRouter, usePathname)
- `next/image` (simplified img tag)
- `next/link` (simplified a tag)
- `next-themes` (useTheme)
- `motion/react` (motion divs without animations)
- Global `fetch` for API calls

## End-to-End Tests (Playwright)

### Running

```bash
npm run test:e2e            # Headless run
npm run test:e2e:ui         # With Playwright UI mode
```

### Test Files

Located in `e2e/`:

| File | Tests |
|------|-------|
| `homepage.spec.ts` | Landing page rendering, navigation, CTAs |
| `login.spec.ts` | Login form, validation, OAuth buttons |
| `auth-flows.spec.ts` | Sign up, sign in, sign out flows |
| `navigation.spec.ts` | Navigation between pages, active states |
| `dark-mode.spec.ts` | Theme toggle, persistence |
| `command-palette.spec.ts` | Cmd+K, search, selection |
| `accessibility.spec.ts` | ARIA labels, keyboard navigation, focus order |

### Playwright Configuration

Configured in `playwright.config.ts`:
- Base URL: `http://localhost:3000`
- Retries: 2
- Browser: Chromium (default)

## Type Checking

```bash
npx tsc --noEmit
```

Run before every commit to catch type errors.

## Test Coverage Goals

| Area | Goal | Status |
|------|------|--------|
| UI Components | 80%+ | ✅ |
| Server Actions | 60%+ | 🔄 Planned |
| API Routes | 70%+ | 🔄 Planned |
| E2E Flows | All critical paths | ✅ |
