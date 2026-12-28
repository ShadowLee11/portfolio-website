# A D M Tanim Tasnam (ShadowLee11) — Portfolio Website

A responsive, local-first personal portfolio for **A D M Tanim Tasnam** ([`ShadowLee11`](https://github.com/ShadowLee11)), built with **Next.js 16 (App Router)**, **TypeScript**, and **Tailwind CSS v4**. It showcases the public GitHub projects under [`ShadowLee11`](https://github.com/ShadowLee11) with descriptions, tech stacks, highlights, and direct repository links.

Only publicly known project information is used — no invented personal details, no tracking, and no external services.

**Live demo:** https://portfolio-website-one-alpha-8dsm88xw81.vercel.app

## Screenshots

Real captures of the live demo above (Chrome headless, viewport 1440×900 and 390×844).

| Desktop — 1440×900 | Mobile — 390×844 |
| --- | --- |
| <img src="docs/screenshots/home-desktop.png" alt="Portfolio home page on desktop: hero, stats and project filters" width="720" /> | <img src="docs/screenshots/home-mobile.png" alt="Portfolio home page on mobile: stacked hero, stats and project section" width="300" /> |

## Features

- **Project showcase** - 15 project cards (CiteRAG RAG chatbot, OpsLedger SaaS dashboard, Korean Job Analyzer extension, AI PR Reviewer, Realtime Collab Board, AI Resume & ATS Analyzer, Job Application Tracker, Ecommerce Storefront, FinPulse Expense Tracker PWA, URL Shortener & Analytics, LLM Eval Platform, TaskFlow Distributed Task Queue, StreamPulse Realtime Analytics Pipeline, Relay Realtime Messaging App, QuizNest Quiz & Education App) with stack badges, highlights, and GitHub links.
- **Search, category and technology filters** — instant client-side filtering plus featured-first sorting.
- **Skills section** — technologies applied across the projects, ranked by frequency, plus role-oriented capability cards.
- **Dark / light mode** — persisted in `localStorage`, defaults to dark, respects the `.dark` class on `<html>`.
- **Contact form (mock)** — client-side validation, success/error states, and local persistence in `localStorage` (nothing is transmitted).
- **SEO metadata** — title template, description, keywords, Open Graph and Twitter card fields, author/creator, robots directives.
- **Responsive layout** — mobile-friendly sticky header, fluid grids, accessible labels and focus states.

## Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (class-based dark variant) |
| Icons | lucide-react |
| Tests | Vitest |
| CI | GitHub Actions |

## Architecture

```text
src/
  lib/
    projects.ts          Project[] data + CATEGORY_LABELS + helpers
      ├─ repoUrl()       → https://github.com/ShadowLee11/<repo>
      ├─ filterProjects()  query × category × skill
      ├─ sortProjects()    featured-first or alphabetical (non-mutating)
      ├─ skillCounts()     technology frequency ranking
      ├─ isValidContactMessage()
      └─ nowIso()
    projects.test.ts     Vitest unit tests (data integrity, filters, validation)
  app/
    layout.tsx           Root layout + SEO metadata (title/description/OG/Twitter)
    globals.css          Tailwind v4 + dark/light variant + smooth scroll
    page.tsx             Client UI: header, hero, #projects, #skills, #contact, footer
```

Data flows one way: static project metadata → pure filter/sort helpers → rendered cards. Theme preference and mock contact submissions live only in the browser's `localStorage` (`portfolio_theme`, `portfolio_contact_messages`).

## Getting Started

```bash
npm install
npm run dev       # http://localhost:3000
```

## Scripts

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint .
npm run test        # vitest run (11 tests)
npm run build       # next build
```

## Testing

`src/lib/projects.test.ts` verifies unique slugs and valid repository links, skills ranking, category/skill/query filtering and combinations, non-mutating featured-first sorting, and contact form validation.

## License

MIT
