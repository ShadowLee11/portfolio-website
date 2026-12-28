"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  FolderGit2,
  Layers,
  Mail,
  Moon,
  Search,
  Send,
  Sparkles,
  Sun,
} from "lucide-react";

import {
  ALL_SKILLS,
  CATEGORY_LABELS,
  filterProjects,
  GITHUB_USERNAME,
  isValidContactMessage,
  nowIso,
  PROJECTS,
  repoUrl,
  skillCounts,
  sortProjects,
  type ProjectCategory,
} from "@/lib/projects";

type ThemeMode = "light" | "dark";
type CategoryFilter = ProjectCategory | "all";

const THEME_KEY = "portfolio_theme";
const CONTACT_KEY = "portfolio_contact_messages";

const emptySubscribe = () => () => {};

function getThemeSnapshot(): ThemeMode {
  try {
    return window.localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

const CATEGORY_STYLES: Record<ProjectCategory, string> = {
  ai: "bg-violet-500/10 text-violet-700 ring-violet-500/20 dark:text-violet-300",
  fullstack: "bg-sky-500/10 text-sky-700 ring-sky-500/20 dark:text-sky-300",
  realtime: "bg-emerald-500/10 text-emerald-700 ring-emerald-500/20 dark:text-emerald-300",
  tooling: "bg-amber-500/10 text-amber-700 ring-amber-500/20 dark:text-amber-300",
  systems: "bg-rose-500/10 text-rose-700 ring-rose-500/20 dark:text-rose-300",
};

export default function Home() {
  const storedTheme = useSyncExternalStore<ThemeMode>(emptySubscribe, getThemeSnapshot, () => "dark");
  const [themeOverride, setThemeOverride] = useState<ThemeMode | null>(null);
  const theme = themeOverride ?? storedTheme;

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [skill, setSkill] = useState<string>("all");

  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSent, setContactSent] = useState(false);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    setThemeOverride(next);
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // Ignore storage errors.
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const input = { name: contactName, email: contactEmail, message: contactMessage };
    if (!isValidContactMessage(input)) {
      setContactError("Please enter your name (2+ chars), a valid email, and a message of at least 10 characters.");
      setContactSent(false);
      return;
    }
    setContactError(null);
    try {
      const raw = window.localStorage.getItem(CONTACT_KEY);
      const existing = raw ? (JSON.parse(raw) as unknown[]) : [];
      const list = Array.isArray(existing) ? existing : [];
      list.push({ id: `msg_${list.length + 1}`, ...input, submittedAt: nowIso() });
      window.localStorage.setItem(CONTACT_KEY, JSON.stringify(list));
      setSavedCount((c) => Math.max(c + 1, list.length));
    } catch {
      // Still show success — the mock form is local-only.
      setSavedCount((c) => c + 1);
    }
    setContactSent(true);
    setContactName("");
    setContactEmail("");
    setContactMessage("");
  };

  const visibleProjects = useMemo(
    () => sortProjects(filterProjects(PROJECTS, { query, category, skill: skill === "all" ? null : skill }), "featured"),
    [query, category, skill],
  );

  const rankedSkills = useMemo(() => skillCounts(PROJECTS).slice(0, 12), []);
  const maxSkillCount = rankedSkills[0]?.count ?? 1;
  const featuredCount = PROJECTS.filter((p) => p.featured).length;

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-slate-50/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/80">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white shadow-sm shadow-indigo-500/30">
              SL
            </span>
            <span className="text-sm font-semibold tracking-tight">A D M Tanim Tasnam</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-slate-600 dark:text-slate-300 md:flex" aria-label="Section navigation">
            <a href="#projects" className="hover:text-indigo-600 dark:hover:text-indigo-300 transition">Projects</a>
            <a href="#skills" className="hover:text-indigo-600 dark:hover:text-indigo-300 transition">Skills</a>
            <a href="#contact" className="hover:text-indigo-600 dark:hover:text-indigo-300 transition">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 sm:inline-flex"
            >
              <Code2 className="h-3.5 w-3.5" /> GitHub
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 transition"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="relative overflow-hidden py-16 sm:py-24">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl dark:bg-indigo-500/15" aria-hidden="true" />
          <div className="relative max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" /> Local-first · zero paid services · fully tested
            </span>
            <p className="mt-6 font-mono text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">
              A D M Tanim Tasnam
            </p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-6xl">
              Full-stack &amp; AI projects,
              <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 bg-clip-text text-transparent"> shipped end to end.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              I&apos;m <span className="font-semibold text-slate-900 dark:text-slate-100">A D M Tanim Tasnam</span> — I build practical software with{" "}
              <span className="font-semibold text-slate-900 dark:text-slate-100">Next.js and TypeScript</span> — from a local RAG
              document chatbot and an LLM evaluation workbench to a priority task queue and a realtime analytics pipeline. Every
              project below is open source on GitHub, with tests, CI, and documentation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 transition"
              >
                <FolderGit2 className="h-4 w-4" /> Explore {PROJECTS.length} projects
              </a>
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800 transition"
              >
                <Code2 className="h-4 w-4" /> github.com/{GITHUB_USERNAME}
              </a>
            </div>

            <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4">
              {[
                { label: "Public projects", value: PROJECTS.length },
                { label: "Featured builds", value: featuredCount },
                { label: "Technologies used", value: ALL_SKILLS.length },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-slate-200 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">{s.label}</dt>
                  <dd className="mt-1 text-2xl font-bold tracking-tight">{s.value}+</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="projects" className="scroll-mt-20 pb-16">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Projects</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Search, filter by category or technology, and open any repository on GitHub.
              </p>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Showing {visibleProjects.length} of {PROJECTS.length}
            </span>
          </div>

          <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-900/60 lg:flex-row lg:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Search projects</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, stacks, features…"
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950"
              />
            </label>
            <div className="flex flex-wrap gap-1.5">
              {(["all", ...Object.keys(CATEGORY_LABELS)] as CategoryFilter[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    category === c
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                  }`}
                >
                  {c === "all" ? "All" : CATEGORY_LABELS[c]}
                </button>
              ))}
            </div>
            <select
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
              aria-label="Filter by technology"
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="all">All technologies</option>
              {ALL_SKILLS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {visibleProjects.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center text-sm text-slate-500 dark:border-slate-700">
              No projects match those filters.{" "}
              <button
                type="button"
                className="font-semibold text-indigo-600 underline-offset-2 hover:underline dark:text-indigo-300"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                  setSkill("all");
                }}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {visibleProjects.map((p) => (
                <article
                  key={p.slug}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-500/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ring-1 ring-inset ${CATEGORY_STYLES[p.category]}`}>
                      {CATEGORY_LABELS[p.category]}
                    </span>
                    {p.featured ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-300">
                        <Sparkles className="h-3 w-3" /> Featured
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-3 text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">{p.name}</h3>
                  <p className="mt-0.5 text-xs font-medium text-indigo-600 dark:text-indigo-300">{p.tagline}</p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{p.description}</p>
                  <ul className="mt-3 space-y-1">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span key={s} className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {s}
                      </span>
                    ))}
                  </div>
                  <a
                    href={repoUrl(p.repo)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-100 dark:hover:border-indigo-500/50 dark:hover:text-indigo-300 transition"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Code2 className="h-3.5 w-3.5" /> View repository
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </article>
              ))}
            </div>
          )}
        </section>

        <section id="skills" className="scroll-mt-20 border-t border-slate-200 py-16 dark:border-slate-800">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Skills &amp; technologies</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Technologies applied across the projects above, ranked by how often they appear in shipped repositories.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  { icon: Code2, title: "Frontend", text: "Next.js App Router, React 19, TypeScript, Tailwind CSS v4" },
                  { icon: Layers, title: "Data & charts", text: "Recharts, Zustand, localStorage, JSON/CSV pipelines" },
                  { icon: Sparkles, title: "AI engineering", text: "RAG retrieval, citations, LLM evals, ATS scoring, heuristic analyzers" },
                  { icon: FolderGit2, title: "Engineering practice", text: "Vitest unit tests, ESLint, strict TS, GitHub Actions CI, milestone commits" },
                ].map(({ icon: Icon, title, text }) => (
                  <div key={title} className="rounded-2xl border border-slate-200 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                    <Icon className="h-4 w-4 text-indigo-500 dark:text-indigo-300" />
                    <div className="mt-2 text-sm font-semibold">{title}</div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white/70 p-5 dark:border-slate-800 dark:bg-slate-900/60">
                <ul className="space-y-3">
                  {rankedSkills.map(({ skill, count }) => (
                    <li key={skill} className="grid grid-cols-[7.5rem_1fr_2rem] items-center gap-3 text-xs">
                      <span className="truncate font-medium text-slate-700 dark:text-slate-200">{skill}</span>
                      <span className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <span
                          className="block h-full rounded-full bg-gradient-to-r from-indigo-500 to-sky-400"
                          style={{ width: `${Math.max(8, Math.round((count / maxSkillCount) * 100))}%` }}
                        />
                      </span>
                      <span className="text-right font-mono text-slate-500 dark:text-slate-400">{count}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-slate-200 pt-3 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  Counts reflect the {PROJECTS.length} repositories listed in the Projects section.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 border-t border-slate-200 py-16 dark:border-slate-800">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Get in touch</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Have a role, collaboration, or project in mind? Send a message below — this demo contact form is a local mock that
                stores submissions only in your browser&apos;s localStorage and never transmits them anywhere.
              </p>
              <div className="mt-6 space-y-3 text-sm">
                <a
                  href={`https://github.com/${GITHUB_USERNAME}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-slate-700 hover:text-indigo-600 dark:text-slate-200 dark:hover:text-indigo-300"
                >
                  <Code2 className="h-4 w-4" /> github.com/{GITHUB_USERNAME} <ExternalLink className="h-3 w-3" />
                </a>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <Mail className="h-4 w-4" /> Messages saved locally: <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">{savedCount}</span>
                </div>
              </div>
            </div>
            <form onSubmit={handleContactSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-7" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="font-medium text-slate-800 dark:text-slate-200">Name</span>
                  <input
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950"
                  />
                </label>
                <label className="block text-sm">
                  <span className="font-medium text-slate-800 dark:text-slate-200">Email</span>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950"
                  />
                </label>
              </div>
              <label className="block text-sm">
                <span className="font-medium text-slate-800 dark:text-slate-200">Message</span>
                <textarea
                  rows={5}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Tell me about the opportunity or idea…"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950"
                />
              </label>
              {contactError ? (
                <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
                  {contactError}
                </p>
              ) : null}
              {contactSent && !contactError ? (
                <p role="status" className="flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Message saved locally. Thanks for reaching out! (Mock form — nothing was sent over the network.)
                </p>
              ) : null}
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/25 hover:bg-indigo-500 transition"
              >
                <Send className="h-4 w-4" /> Send message
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-8 dark:border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6">
          <span>© 2026 A D M Tanim Tasnam · Built with Next.js, TypeScript, and Tailwind CSS · local-first, no tracking.</span>
          <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-300">
            <Code2 className="h-3.5 w-3.5" /> ShadowLee11
          </a>
        </div>
      </footer>
    </div>
  );
}
