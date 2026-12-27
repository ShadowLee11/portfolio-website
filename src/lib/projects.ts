export type ProjectCategory = "ai" | "fullstack" | "realtime" | "tooling" | "systems";

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  stack: string[];
  highlights: string[];
  repo: string;
  featured?: boolean;
}

export const GITHUB_USERNAME = "ShadowLee11";

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  ai: "AI & LLM",
  fullstack: "Full-stack SaaS",
  realtime: "Realtime & Collaboration",
  tooling: "Developer Tools",
  systems: "Systems & Data",
};

/**
 * Project showcase data — sourced strictly from the public repositories under
 * https://github.com/ShadowLee11. No personal details beyond the GitHub handle.
 */
export const PROJECTS: Project[] = [
  {
    slug: "rag-doc-chatbot",
    name: "CiteRAG — RAG Document Chatbot",
    tagline: "Local-first document Q&A with clickable citations",
    description:
      "Full-stack Retrieval-Augmented Generation chatbot with a zero-dependency hybrid local retrieval engine. Upload PDF, Markdown, or text files, inspect chunking, ask grounded questions with inline citations, and measure retrieval accuracy with an evaluation suite.",
    category: "ai",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vitest", "Local Hybrid Retrieval"],
    highlights: ["Hybrid local retrieval engine", "Inline citations [1], [2]", "Retrieval evaluation suite"],
    repo: "rag-doc-chatbot",
    featured: true,
  },
  {
    slug: "saas-ops-dashboard",
    name: "OpsLedger — SaaS Ops Dashboard",
    tagline: "Multi-workspace SaaS operations console",
    description:
      "Operations dashboard MVP covering organizations and workspaces, customers, subscriptions and plan tiers, invoices and payments, usage metrics, activity audit log, and workspace settings — backed by deterministic seed data and a local JSON store.",
    category: "fullstack",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts", "Zod", "Vitest"],
    highlights: ["Multi-organization switcher", "MRR / ARR & usage KPIs", "Invoices, plans & audit log"],
    repo: "saas-ops-dashboard",
    featured: true,
  },
  {
    slug: "korean-job-analyzer-extension",
    name: "Korean Job Analyzer Extension",
    tagline: "Local job posting parser & tech-stack extractor",
    description:
      "Browser extension and web tool that analyzes Korean job postings (Saramin, Wanted, JobKorea) with local rule-based parsing to extract tech stacks, experience levels, requirements, and salary estimates — no external APIs.",
    category: "tooling",
    stack: ["TypeScript", "Next.js", "Browser Extension (Manifest V3)", "Jest"],
    highlights: ["Korean JD heuristic parser", "Tech stack extraction", "MV3 popup + content scripts"],
    repo: "korean-job-analyzer-extension",
  },
  {
    slug: "ai-pr-reviewer",
    name: "AI PR Reviewer",
    tagline: "Local-first pull request review assistant",
    description:
      "Code review dashboard that analyzes PR diffs locally for hardcoded secrets, dangerous injections, memory leaks, missing error handling, large diffs, console statements, and TODOs — producing a scorecard across security, readability, and complexity.",
    category: "tooling",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Static Heuristic Analyzers", "Jest"],
    highlights: ["Security smell detection", "Health scorecard", "Demo presets + custom PR fetch"],
    repo: "ai-pr-reviewer",
  },
  {
    slug: "realtime-collab-board",
    name: "Realtime Collab Board",
    tagline: "Multiplayer whiteboard & agile retro board",
    description:
      "Collaborative board with sticky notes, shapes, arrows, text, freehand pen and eraser, agile retrospective templates, peer presence badges, sticky-note voting, a session timer, and JSON import/export — synced across tabs via BroadcastChannel.",
    category: "realtime",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "BroadcastChannel", "Vitest"],
    highlights: ["BroadcastChannel peer sync", "Retro templates & voting", "Session timer + JSON export"],
    repo: "realtime-collab-board",
  },
  {
    slug: "ai-resume-analyzer",
    name: "AI Resume & ATS Analyzer",
    tagline: "Keyword match scoring & ATS compliance checks",
    description:
      "Local-first resume analyzer that compares resume text against a job description to compute a keyword match score, highlight matched and missing skills, run ATS checks, and generate actionable suggestions with copyable reports.",
    category: "ai",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vitest"],
    highlights: ["Matched vs missing skills", "6 ATS compliance checks", "Optional Gemini key (offline by default)"],
    repo: "ai-resume-analyzer",
  },
  {
    slug: "job-application-tracker",
    name: "Job Application Tracker",
    tagline: "Kanban pipeline with analytics and CSV import/export",
    description:
      "Application pipeline with drag-and-drop stages (Wishlist, Applied, Interviewing, Offer, Rejected, Archived), deadlines and reminders, conversion charts, per-application timeline notes, and CSV export/import persisted locally.",
    category: "fullstack",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "Recharts", "Vitest"],
    highlights: ["Drag-and-drop Kanban", "Conversion & status charts", "CSV export / import"],
    repo: "job-application-tracker",
  },
  {
    slug: "ecommerce-storefront",
    name: "Ecommerce Storefront",
    tagline: "Hardware catalog, cart, checkout mock & admin-lite inventory",
    description:
      "Storefront with product catalog, search, category and price filters, sorting, product detail with gallery and specs, cart with stock bounds, simulated checkout, order history, and an admin-lite inventory CRUD view.",
    category: "fullstack",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "localStorage", "Vitest"],
    highlights: ["Search / filter / sort catalog", "Cart + mock checkout + orders", "Admin-lite inventory CRUD"],
    repo: "ecommerce-storefront",
  },
  {
    slug: "expense-tracker-pwa",
    name: "FinPulse — Expense Tracker PWA",
    tagline: "Budgets, charts and reports with offline-ready PWA basics",
    description:
      "Personal finance PWA for income and expense CRUD, custom categories, monthly budgets with warning thresholds, category breakdown charts, monthly reports, CSV export, localStorage persistence, and a web app manifest plus service worker.",
    category: "fullstack",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts", "PWA", "Vitest"],
    highlights: ["Income / expense CRUD", "Budgets & threshold warnings", "Manifest + service worker"],
    repo: "expense-tracker-pwa",
  },
  {
    slug: "url-shortener-analytics",
    name: "URL Shortener & Analytics",
    tagline: "Short links with click analytics, QR codes and expiry",
    description:
      "Link shortener with custom aliases, expiry dates, tags, and a redirect route that records click telemetry (country, device, browser, referrer). Includes an analytics dashboard, QR code generator with SVG download, and search/filter management.",
    category: "fullstack",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "localStorage", "Vitest"],
    highlights: ["Custom aliases & expiry", "Geo / device / referrer analytics", "SVG QR codes"],
    repo: "url-shortener-analytics",
  },
  {
    slug: "llm-eval-platform",
    name: "LLM Eval Platform",
    tagline: "Datasets, prompt versioning & run comparison",
    description:
      "Evaluation workbench with dataset and test-case management (CSV bulk import), prompt versioning with model parameters, local scoring metrics (exact match, keyword match, JSON validity, length, latency, cost estimate), run comparison charts, JSON export, and optional Gemini support.",
    category: "ai",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vitest"],
    highlights: ["Prompt versioning", "Local scoring + cost estimates", "Baseline vs optimized run diff"],
    repo: "llm-eval-platform",
    featured: true,
  },
  {
    slug: "distributed-task-queue",
    name: "TaskFlow — Distributed Task Queue",
    tagline: "Priority queue engine with retries, DLQ and live charts",
    description:
      "In-browser simulator of a distributed job queue: critical-to-low priority scheduling, worker pool concurrency, exponential backoff retries, dead-letter queue with requeue, delayed scheduling, rolling-second rate limits, seeded deterministic RNG, and live throughput and latency charts.",
    category: "systems",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts", "Vitest"],
    highlights: ["Priority + FIFO scheduling", "Exponential backoff & DLQ", "Rate limiting + worker pool"],
    repo: "distributed-task-queue",
    featured: true,
  },
  {
    slug: "realtime-analytics-pipeline",
    name: "StreamPulse — Realtime Analytics Pipeline",
    tagline: "Streaming windows, funnels, cohorts & anomaly detection",
    description:
      "Streaming analytics simulator that ingests synthetic sessions, aggregates tumbling windows, computes ordered conversion funnels and cohort retention heatmaps, flags traffic and revenue anomalies with a rolling z-score detector, and exports JSON/CSV reports.",
    category: "systems",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts", "Vitest"],
    highlights: ["Tumbling window aggregation", "Z-score anomaly detection", "Funnel + cohort heatmap"],
    repo: "realtime-analytics-pipeline",
    featured: true,
  },
  {
    slug: "realtime-messaging-app",
    name: "Relay — Realtime Messaging App",
    tagline: "Team chat with channels, DMs, reactions & typing indicators",
    description:
      "Local-first team messaging app with seeded channels and direct messages, a pure event reducer for message, reaction, typing, read and delete events, unread badges, message search with highlighting, simulated teammate replies, and cross-tab sync via BroadcastChannel.",
    category: "realtime",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "BroadcastChannel", "Vitest"],
    highlights: ["Channels, DMs & unread badges", "Reactions, typing & read state", "BroadcastChannel cross-tab sync"],
    repo: "realtime-messaging-app",
  },
  {
    slug: "quiz-education-app",
    name: "QuizNest — Quiz & Education App",
    tagline: "Timed quizzes, results analysis, leaderboard & JSON packs",
    description:
      "Local-first quiz app with built-in and custom quizzes across categories, single-choice, multi-select and true/false questions, a countdown timer with auto-submit, question-by-question results analysis, a local leaderboard, and validated JSON import/export.",
    category: "fullstack",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "localStorage", "Vitest"],
    highlights: ["Timed player with auto-submit", "Per-question results analysis", "JSON quiz pack import / export"],
    repo: "quiz-education-app",
  },
];

export const ALL_SKILLS: string[] = Array.from(new Set(PROJECTS.flatMap((p) => p.stack))).sort();

export function repoUrl(repo: string): string {
  return `https://github.com/${GITHUB_USERNAME}/${repo}`;
}

/** Wall-clock helper kept outside components so render logic stays pure. */
export function nowIso(): string {
  return new Date().toISOString();
}

export function filterProjects(
  projects: Project[],
  options: { query?: string; category?: ProjectCategory | "all"; skill?: string | null },
): Project[] {
  const q = (options.query ?? "").trim().toLowerCase();
  const category = options.category ?? "all";
  const skill = options.skill ?? null;
  return projects.filter((p) => {
    if (category !== "all" && p.category !== category) return false;
    if (skill && !p.stack.includes(skill)) return false;
    if (!q) return true;
    const haystack = [p.name, p.tagline, p.description, p.category, ...p.stack, ...p.highlights].join(" ").toLowerCase();
    return haystack.includes(q);
  });
}

export function sortProjects(projects: Project[], mode: "featured" | "name" = "featured"): Project[] {
  const copy = [...projects];
  if (mode === "name") return copy.sort((a, b) => a.name.localeCompare(b.name));
  return copy.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || a.name.localeCompare(b.name));
}

export function skillCounts(projects: Project[]): Array<{ skill: string; count: number }> {
  const counts = new Map<string, number>();
  for (const p of projects) {
    for (const s of p.stack) counts.set(s, (counts.get(s) ?? 0) + 1);
  }
  return [...counts.entries()].map(([skill, count]) => ({ skill, count })).sort((a, b) => b.count - a.count || a.skill.localeCompare(b.skill));
}

export function isValidContactMessage(input: { name: string; email: string; message: string }): boolean {
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim());
  return input.name.trim().length >= 2 && emailOk && input.message.trim().length >= 10;
}
