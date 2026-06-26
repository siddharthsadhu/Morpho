# Contributing

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/morpho.git`
3. Install dependencies: `npm install`
4. Create a branch: `git checkout -b feat/your-feature`
5. Make changes and commit
6. Push and open a Pull Request

## Development Workflow

1. **Find something to work on** — Check [ROADMAP.md](./ROADMAP.md) or open an issue
2. **Read context** — Start with `docs/project/PROJECT_OVERVIEW.md` and `ai/AI_CONTEXT.md`
3. **Plan** — Understand the architecture before writing code
4. **Implement** — Follow the coding standards in `ai/AI_RULES.md`
5. **Test** — Ensure existing tests pass, add new tests for new features
6. **Typecheck** — Run `npx tsc --noEmit` to catch type errors
7. **Lint** — Run `npm run lint` to check code quality
8. **Submit PR** — Describe what you changed and why

## Code Standards

See [AI_RULES.md](./ai/AI_RULES.md) for complete coding conventions.

Key points:
- TypeScript everywhere, no `any` types
- No hardcoded colors (use CSS variables)
- Server Actions for form mutations, API Routes for reads
- All routes must authenticate with `getCurrentUser()`
- Snake_case for database, camelCase for TypeScript
- Kebab-case for file names

## Testing

- **Unit tests**: `npm test` — Run Vitest tests
- **E2E tests**: `npm run test:e2e` — Run Playwright tests
- **Type check**: `npx tsc --noEmit` — Verify TypeScript
- **Lint**: `npm run lint` — Run ESLint

Add tests for any new components or features.

## Pull Request Guidelines

- One feature/fix per PR
- Include tests if adding new functionality
- Update documentation if changing behavior
- Keep PRs small and focused
- Write clear commit messages following conventional commits

## Questions?

Open an issue or start a discussion. We're happy to help!
