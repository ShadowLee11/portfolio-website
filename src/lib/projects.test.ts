import { describe, expect, it } from "vitest";

import {
  ALL_SKILLS,
  filterProjects,
  isValidContactMessage,
  PROJECTS,
  repoUrl,
  skillCounts,
  sortProjects,
} from "./projects";

describe("portfolio project data", () => {
  it("contains unique slugs and public repo links", () => {
    const slugs = PROJECTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(PROJECTS.length).toBeGreaterThanOrEqual(15);
    for (const p of PROJECTS) {
      expect(p.repo).toMatch(/^[a-z0-9-]+$/);
      expect(repoUrl(p.repo)).toBe(`https://github.com/ShadowLee11/${p.repo}`);
      expect(p.stack.length).toBeGreaterThan(0);
    }
  });

  it("derives a sorted, de-duplicated skills list", () => {
    expect(ALL_SKILLS).toContain("Next.js");
    expect(ALL_SKILLS).toEqual([...ALL_SKILLS].sort());
    expect(new Set(ALL_SKILLS).size).toBe(ALL_SKILLS.length);
  });

  it("ranks skills by frequency", () => {
    const counts = skillCounts(PROJECTS);
    expect(counts[0].skill).toBe("Next.js");
    expect(counts[0].count).toBe(PROJECTS.length);
  });
});

describe("filterProjects", () => {
  it("filters by category", () => {
    const systems = filterProjects(PROJECTS, { category: "systems" });
    expect(systems.length).toBe(2);
    expect(systems.every((p) => p.category === "systems")).toBe(true);
  });

  it("filters by skill tag", () => {
    const recharts = filterProjects(PROJECTS, { skill: "Recharts" });
    expect(recharts.length).toBeGreaterThanOrEqual(3);
    expect(recharts.every((p) => p.stack.includes("Recharts"))).toBe(true);
  });

  it("matches free-text queries across name, stack, and description", () => {
    expect(filterProjects(PROJECTS, { query: "queue" }).map((p) => p.slug)).toContain("distributed-task-queue");
    expect(filterProjects(PROJECTS, { query: "broadcastchannel" }).map((p) => p.slug)).toEqual(["realtime-collab-board", "realtime-messaging-app"]);
    expect(filterProjects(PROJECTS, { query: "quiz pack" }).map((p) => p.slug)).toEqual(["quiz-education-app"]);
    expect(filterProjects(PROJECTS, { query: "zzzz-no-match" })).toEqual([]);
  });

  it("combines query, category, and skill filters", () => {
    const result = filterProjects(PROJECTS, { query: "analytics", category: "systems", skill: "TypeScript" });
    expect(result.map((p) => p.slug)).toEqual(["realtime-analytics-pipeline"]);
  });
});

describe("sortProjects", () => {
  it("puts featured projects first, then sorts alphabetically", () => {
    const sorted = sortProjects(PROJECTS, "featured");
    const featuredCount = PROJECTS.filter((p) => p.featured).length;
    expect(sorted.slice(0, featuredCount).every((p) => p.featured)).toBe(true);
    expect(sorted[featuredCount].featured).toBeFalsy();
  });

  it("does not mutate the input array", () => {
    const before = PROJECTS.map((p) => p.slug);
    sortProjects(PROJECTS, "name");
    expect(PROJECTS.map((p) => p.slug)).toEqual(before);
  });
});

describe("isValidContactMessage", () => {
  it("accepts well-formed messages", () => {
    expect(isValidContactMessage({ name: "Recruiter", email: "recruiter@example.com", message: "Would love to chat about a role." })).toBe(true);
  });

  it("rejects invalid email, short name, or short message", () => {
    expect(isValidContactMessage({ name: "Recruiter", email: "not-an-email", message: "Would love to chat about a role." })).toBe(false);
    expect(isValidContactMessage({ name: "A", email: "a@b.co", message: "Would love to chat about a role." })).toBe(false);
    expect(isValidContactMessage({ name: "Recruiter", email: "a@b.co", message: "too short" })).toBe(false);
  });
});
