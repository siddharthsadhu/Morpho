# Morpho

Morpho is a premium, full-stack, AI-powered job search, match, and application tracking assistant. Built with **Next.js 16**, **InsForge**, and **Redux Toolkit**, it simplifies the job hunting process by scanning multiple job boards simultaneously, evaluating role compatibility using LLM intelligence, generating tailored resumes and cover letters, and tracking application workflows.

The application features a premium UI/UX design with smooth Framer Motion animations, custom cursor physics, global command palettes, real-time notification overlays, toggleable audio cues, and swipeable mobile bottom navigation.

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

* **Multi-Board Job Search**: Simultaneously scans 8 job boards to retrieve relevant listings based on user titles and location constraints.
* **AI Match Scoring**: Automatically computes a compatibility score (0-100) against your candidate profile, identifying matching skills, missing skill gaps, and generating matching reasons.
* **Interactive Profile & Onboarding**: Automatically extracts skills, experience levels, and history from uploaded resume PDFs using LLM-driven parsing.
* **Resume PDF Generation**: Instantly renders clean, professional, print-ready PDF resumes directly from your saved profile data.
* **Tailored Cover Letter Generator**: Creates context-aware cover letters customized to specific job descriptions with tone selection options (formal, enthusiastic, conversational).
* **Application Tracker**: Full workflow dashboard to manage application statuses (`applied`, `interview`, `offer`, `rejected`), log interview notes, and track milestones.
* **Premium UX/UI Details**: 
  * Spring-animated custom cursor system that reacts dynamically to clicks and hovers.
  * Global Command Palette (`Ctrl+K` / `Cmd+K`) for fast keyboard navigation.
  * Real-time Notification Center to track background tasks.
  * Responsive mobile bottom nav and touch-based swipe gestures.
  * Interactive 3D Spline scene and animated floating glowing orbs.
  * Toggleable audio feedback for system events and buttons.

---

## ⚙️ Tech Stack

* **Framework**: Next.js 16 (App Router)
* **Backend**: InsForge (PostgreSQL database, authentication, file storage, and real-time triggers)
* **State Management**: Redux Toolkit (global UI state, searches, and audio settings)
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
Create a `.env.local` file in the root of the project and add the keys from your `.env.example`.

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

# Job Search Credentials
ADZUNA_APP_ID=your-adzuna-app-id
ADZUNA_APP_KEY=your-adzuna-app-key
```

---

## 🧪 Testing

The codebase includes comprehensive unit, integration, and E2E test coverage.

### Run Unit & Integration Tests (Vitest)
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
├── app/                  # Next.js pages, layouts, and API routes
├── components/           # Reusable UI, animations, and layout modules
├── hooks/                # Custom React hooks (sound, swipe, keyboard, etc.)
├── lib/                  # Initialization helpers, utils, and clients
├── migrations/           # Database schema migrations
├── store/                # Redux state configuration
├── __tests__/            # Vitest unit test suites
└── e2e/                  # Playwright end-to-end test cases
```
