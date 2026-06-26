# Releases

## Versioning

Morpho follows [Semantic Versioning](https://semver.org/):
- **Major** — Breaking changes (architecture, database schema)
- **Minor** — New features, non-breaking additions
- **Patch** — Bug fixes, performance improvements

## Release Process

1. All tests pass (`npm test`, `npm run test:e2e`)
2. TypeScript compiles (`npx tsc --noEmit`)
3. Lint passes (`npm run lint`)
4. Production build succeeds (`npm run build`)
5. Version bumped in `package.json` and `CHANGELOG.md`
6. Tagged with `git tag v0.x.x`
7. Deployed to production

## Release Checklist

- [ ] Unit tests pass
- [ ] E2E tests pass
- [ ] TypeScript compiles clean
- [ ] Lint passes
- [ ] Build succeeds
- [ ] Changelog updated
- [ ] Version bumped
- [ ] Tag created
- [ ] Deployed
- [ ] Smoke test in production

## Current Release

### v0.1.0 (2026-06-26)

Initial MVP release. See [CHANGELOG.md](./CHANGELOG.md) for details.
