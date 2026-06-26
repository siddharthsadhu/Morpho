# AI Workflow

## Development Workflow

```mermaid
graph TD
    A[User Request] --> B[Gather Context]
    B --> C[Read Key Files]
    C --> D{Understand?}
    D -->|No| E[Research More]
    E --> C
    D -->|Yes| F[Plan Changes]
    F --> G[Implement]
    G --> H[Typecheck / Test]
    H --> I{Pass?}
    I -->|No| J[Fix Issues]
    J --> H
    I -->|Yes| K[Review Code]
    K --> L{Approved?}
    L -->|No| M[Address Feedback]
    M --> G
    L -->|Yes| N[Present Summary]
```

## AI-Assisted Feature Development Process

1. **Request**: User describes desired feature or bug fix
2. **Context gathering**: File picker + code searcher to find relevant files
3. **Research**: Check SDK docs, API documentation, and existing patterns
4. **Planning**: Write ordered todos before implementing
5. **Implementation**: Edit files with targeted changes (str_replace) or create new files
6. **Validation**: TypeScript typecheck, lint, test (unit + e2e)
7. **Review**: Code review agent checks for issues
8. **Refinement**: Fix issues found in review
9. **Presentation**: Summarize changes and suggest follow-ups

## AI Agents Used

| Agent | Purpose |
|-------|---------|
| **File Picker** | Find relevant files in codebase by fuzzy matching |
| **Code Searcher** | Pattern-based code search (ripgrep) |
| **Researcher (Web)** | Browse web for documentation and solutions |
| **Researcher (Docs)** | Read specific library documentation |
| **Basher** | Run terminal commands |
| **Code Reviewer** | Review changes for issues |
| **Thinker** | Deep reasoning for complex problems |

## AI Limitations & Known Issues

1. **Gemini free tier quota** — The API returns 429 after ~60 requests/minute. All AI features have fallbacks.
2. **pdf-parse import** — Must use `require("pdf-parse/lib/pdf-parse.js")` to avoid debug mode crash
3. **Tailwind v4** — The project uses Tailwind CSS v4, not v3. Configuration is via `postcss.config.mjs`, not `tailwind.config.js`.
4. **Next.js 16** — Some APIs may differ from Next.js 14/15. Check deprecation notices if features don't work.
5. **InsForge SDK** — `@insforge/sdk` version 1.3.1 with custom methods. Don't assume Supabase API compatibility.
6. **Storage uploads** — SDK has no upsert, so remove before upload.
