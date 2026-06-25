# Morpho

Morpho is a premium, full-stack, AI-powered job search, matching, and application tracking platform. It allows users to set up a comprehensive professional profile, upload and parse their resume, discover jobs via the Adzuna API, score matches, generate tailored PDF resumes, create cover letters, and perform automated company research using cloud browsers.

The entire interface features a state-of-the-art design with smooth animations, custom cursor effects, sound notifications, swipe gestures, a command palette, and a bottom navigation bar for mobile users.

---

## 📋 Table of Contents

1. ✨ [Features](#-features)
2. ⚙️ [Tech Stack](#%EF%B8%8F-tech-stack)
3. 🤸 [Quick Start](#-quick-start)
4. ⚙️ [Environment Variables](#%EF%B8%8F-environment-variables)
5. 🧪 [Testing](#-testing)
6. 📁 [Folder Structure](#-folder-structure)

---

## ✨ Features

* **Premium UI/UX Animations**: Custom cursor trail, interactive button magnetics, scroll progress indicators, and text reveal effects powered by Framer Motion.
* **Onboarding & Resume Extraction**: Automatically extracts profile details (skills, experiences, education) from an uploaded resume PDF using LLM intelligence.
* **Job Discovery (Adzuna)**: Fetches live job listings from the Adzuna API based on search queries and target locations.
* **AI Match Scoring**: Ranks job listings from 0-100 against candidate profiles, outputting matching skills, missing skills, and detailed matching rationale.
* **Company Research Agent**: Uses a headless cloud browser (Browserbase) and AI web control (Stagehand) to crawl company pages and build a structured dossier (tech stack, values, and interview prep).
* **Cover Letter Generator**: Tailors cover letters to specific job descriptions with options for tone (formal, enthusiastic, conversational).
* **PDF Resume Generation**: Produces a clean, print-ready PDF resume directly from the user's updated profile.
* **Command Palette**: Global search shortcut (`Ctrl+K` or `Cmd+K`) to search jobs and navigate settings instantly.
* **Notification Center**: Real-time alerts and logs showing agent progress during company research.
* **Mobile Enhancements**: Dedicated bottom navigation bar and touch-based swipe gestures.
* **Sound Effects**: Immersive, toggleable UI audio feedback for user interactions and notifications.

---

## ⚙️ Tech Stack

* **Framework**: Next.js 16 (App Router)
* **Backend (BaaS)**: InsForge (Database, Auth, File Storage, Real-time)
* **State Management**: Redux Toolkit
* **Automation**: Browserbase (Cloud Browser) & Stagehand (AI Browser Automation)
* **Intelligence**: OpenAI SDK (compatible with Gemini and GPT endpoints)
* **Analytics**: PostHog
* **PDF Engine**: `@react-pdf/renderer`
* **Styling**: Tailwind CSS & Framer Motion (`motion/react`)
* **Testing**: Vitest (Unit/Integration) & Playwright (End-to-End)

---

## 🤸 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/siddharthsadhu/Morpho.git
cd Morpho
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a `.env.local` file in the root of the project and define your keys (see [Environment Variables](#%EF%B8%8F-environment-variables) below).

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## ⚙️ Environment Variables

Add the following to your local `.env.local` file:

```env
NEXT_PUBLIC_INSFORGE_URL=https://your-project.insforge.app
NEXT_PUBLIC_INSFORGE_ANON_KEY=your-insforge-anon-key

NEXT_PUBLIC_POSTHOG_KEY=your-posthog-key
NEXT_PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com

# LLM Configurations
OPENAI_API_KEY=your-openai-api-key
# OR Gemini API Key if using Gemini OpenAI-compatible gateway:
GEMINI_API_KEY=your-gemini-api-key

# Browserbase & Stagehand (for company research agent)
BROWSERBASE_API_KEY=your-browserbase-api-key
BROWSERBASE_PROJECT_ID=your-browserbase-project-id

# Job Search
ADZUNA_APP_ID=your-adzuna-app-id
ADZUNA_APP_KEY=your-adzuna-app-key
```

---

## 🧪 Testing

The codebase has full test coverage across unit, integration, and E2E suites.

### Run Unit and Integration Tests (Vitest)
```bash
npm run test
```

### Run End-to-End Tests (Playwright)
```bash
npx playwright test
```

---

## 📁 Folder Structure

```
/
├── app/                  # Next.js pages & API routes
├── components/           # UI elements & layout sections
├── hooks/                # Custom React hooks (swipe, sound, keyboard, etc.)
├── lib/                  # Configurations & client initialization helpers
├── migrations/           # Database schema migrations
├── store/                # Redux state configuration
├── __tests__/            # Vitest unit test suites
└── e2e/                  # Playwright end-to-end test cases
```
