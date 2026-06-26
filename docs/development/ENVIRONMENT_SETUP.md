# Environment Setup

## Required Software

| Software | Version | Purpose |
|----------|---------|---------|
| Node.js | >= 18 (recommended 22+) | JavaScript runtime |
| npm | (ships with Node.js) | Package manager |
| Git | Latest | Version control |
| Code editor | Any | VS Code recommended |

## Installation

### 1. Node.js

**Option A: Download from website**
https://nodejs.org/ (download LTS version)

**Option B: Using nvm (recommended)**
```bash
# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash

# Install Node.js 22
nvm install 22
nvm use 22
```

### 2. Clone the Repository

```bash
git clone <repository-url>
cd morpho
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Environment Variables

```bash
cp .env.example .env.local
```

Then edit `.env.local` with your API keys. See [CONFIGURATION.md](./CONFIGURATION.md) for detailed instructions.

Minimum required:
```
NEXT_PUBLIC_INSFORGE_URL=https://8mx7urwj.us-east.insforge.app
NEXT_PUBLIC_INSFORGE_ANON_KEY=<get from InsForge CLI>
GEMINI_API_KEY=<get from Google AI Studio>
```

### 5. Run Database Migrations

```bash
npx @insforge/cli db migrate
```

### 6. Start Development Server

```bash
npm run dev
```

Open http://localhost:3000

## IDE Setup (VS Code)

Recommended extensions:
- **Tailwind CSS IntelliSense** — Autocomplete for Tailwind classes
- **ESLint** — In-editor linting
- **Prettier** — Code formatting
- **TypeScript + JavaScript** — Built-in support

### VS Code Settings

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "typescript.updateImportsOnFileMove.enabled": "always",
  "tailwindCSS.experimental.classRegex": [
    ["clsx\\(([^)]*)\\)", "'([^']*)'"]
  ]
}
```

## Troubleshooting Setup

### `npm install` fails
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and `package-lock.json`, then reinstall
- Check Node.js version: `node --version` (must be 18+)

### Dev server won't start
- Check `.env.local` exists
- Verify `NEXT_PUBLIC_INSFORGE_URL` is correct
- Check for port conflicts: `lsof -i :3000`

### TypeScript errors
- Run `npx tsc --noEmit` to see all errors
- Check for missing `@types/*` packages
- Ensure TypeScript version matches `package.json`

### InsForge connection errors
```bash
# Verify the project is linked
npx @insforge/cli project list

# Check secrets are set
npx @insforge/cli secrets list
```
