# Security Policy

## Supported Versions

| Version | Supported |
|---------|-----------|
| 0.1.x   | ✅ |

## Reporting a Vulnerability

If you discover a security vulnerability in Morpho, please report it by emailing [INSERT EMAIL]. Do not create a public GitHub issue.

We will acknowledge receipt within 48 hours and provide a timeline for a fix.

## Security Practices

### Authentication
- JWTs stored in httpOnly cookies (refresh tokens)
- Access tokens in non-httpOnly cookies for SSR auth
- CSRF protection on auth endpoints
- OAuth 2.0 PKCE flow for external providers

### Data Protection
- All API routes require authentication
- Row Level Security (RLS) on all database tables
- Storage files isolated by user ID path prefix
- No sensitive data in URL parameters
- No stack traces in production error responses

### API Keys
- Stored in `.env.local`, never committed to version control
- `GEMINI_API_KEY` is the most critical secret
- `NEXT_PUBLIC_*` keys are public (safe to expose)

### Third-Party Services
- InsForge: All communication over HTTPS
- Gemini API: API key-based authentication over HTTPS
- Job sources: Public APIs, no sensitive data transmitted

## Data Retention

- User profiles persisted until account deletion
- Job search results persisted for user reference
- Resume files stored in private bucket until deleted
- Application records kept for user history

## Dependency Security

Dependencies are scanned during `npm install`. Keep packages updated:

```bash
npm audit        # Check for vulnerabilities
npm update       # Update within semver ranges
```
