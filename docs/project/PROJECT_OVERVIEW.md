# Project Overview

## Problem Statement

Job searching is fragmented, time-consuming, and inefficient. Candidates must:
- Manually search multiple job boards (LinkedIn, RemoteOK, Indeed, etc.)
- Read through each job description to determine fit
- Research companies before applying
- Write tailored cover letters for each application
- Track applications across spreadsheets or memory

This process takes hours per day and leads to missed opportunities, generic applications, and burnout.

## Solution

**Morpho** is an AI-powered job search assistant that automates the discovery, evaluation, and application process. It:

- Searches **9+ job sources** simultaneously in one query
- **Scores jobs** against your profile using AI (Gemini) with a fallback keyword matcher
- **Researches companies** automatically (culture, tech stack, interview prep)
- **Generates tailored cover letters** per job
- **Tracks applications** with status pipeline (Applied → Interview → Offer → Rejected)
- **Notifies** you of new high-match jobs and application updates

## Goals

1. Reduce job search time from hours to minutes
2. Surface only high-quality, relevant job matches
3. Provide actionable company research to improve interview outcomes
4. Centralize application tracking with status visibility
5. Enable one-click cover letter generation tailored to each role

## Scope

### In Scope
- Multi-source job aggregation (9+ boards)
- AI-powered job scoring against user profile
- Automated company research via web scraping + AI synthesis
- Cover letter generation with tone selection
- Application pipeline management (CRUD + status tracking)
- Resume upload and AI-based profile extraction from PDF
- Dashboard with analytics (match distribution, activity charts, funnel)
- Real-time notifications for new matches and updates
- Dark/light theme support
- Mobile-responsive layout with bottom navigation

### Non-Scope
- Direct job application submission (external redirect)
- Resume parsing beyond text extraction (no layout preservation)
- Multi-language support
- Offline mode
- Native mobile apps (PWA-capable web app)

## Target Users

- **Job seekers** actively looking for software engineering, tech, and remote roles
- **Career switchers** entering tech who need to identify transferable skills
- **Recent graduates** searching for entry-level and internship positions

## Business Value

- **Candidate side**: 10x faster job search, higher quality matches, better interview prep
- **Platform value**: Aggregation creates a single pane of glass across fragmented job markets
- **Data moat**: Profile + scoring + research data improves over time
