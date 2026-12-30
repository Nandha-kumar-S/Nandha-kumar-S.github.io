/**
 * The data-access layer — the ONLY path from pages to content.
 *
 * Why this file exists (design.md D3):
 *
 * Right now content lives in typed files under src/content/. Later, the admin
 * change moves reading notes and the work log into a database. When that
 * happens, ONLY this file changes. Every page keeps calling the same functions
 * and never notices.
 *
 * If a page imported `src/content/data.ts` directly, that page would have to be
 * rewritten when the database arrives. Multiply by every page and the "add an
 * admin" change becomes "rewrite the site". So: pages import from here, never
 * from src/content/.
 *
 * Why every function is `async` even though reading a file is instant:
 * a database call WILL be async. Declaring these async now means the later swap
 * changes this file only. Adding `await` to every call site later would be
 * exactly the churn this design exists to prevent.
 */

import {
  blogPosts,
  hackathonWins,
  openSourceContributions,
  packages,
  personalProjects,
  profile,
  publications,
  readingNotes,
  talks,
  workProjects,
} from "@/content/data";
import type {
  BlogPost,
  HackathonWin,
  OpenSourceContribution,
  Package,
  PersonalProject,
  Profile,
  Publication,
  ReadingNote,
  Talk,
  WorkProject,
} from "@/content/types";

/** Newest first, by any ISO date field. */
function byDateDesc<T>(items: T[], getDate: (item: T) => string): T[] {
  return [...items].sort((a, b) => getDate(b).localeCompare(getDate(a)));
}

export async function getProfile(): Promise<Profile> {
  return profile;
}

export async function getWorkProjects(): Promise<WorkProject[]> {
  return workProjects;
}

export async function getPersonalProjects(): Promise<PersonalProject[]> {
  return personalProjects;
}

export async function getOpenSourceContributions(): Promise<
  OpenSourceContribution[]
> {
  // `mergedOn` is only set on merged-PR entries; repo-based ones carry `date`
  // instead. Both are real dates, so both sort — the "" fallback only catches
  // an entry with neither, which sorts last rather than throwing.
  return byDateDesc(openSourceContributions, (c) => c.mergedOn ?? c.date ?? "");
}

export async function getPackages(): Promise<Package[]> {
  return byDateDesc(packages, (p) => p.publishedOn);
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  return byDateDesc(blogPosts, (p) => p.publishedOn);
}

export async function getPublications(): Promise<Publication[]> {
  return publications;
}

export async function getTalks(): Promise<Talk[]> {
  return byDateDesc(talks, (t) => t.date);
}

export async function getHackathonWins(): Promise<HackathonWin[]> {
  return byDateDesc(hackathonWins, (h) => h.date);
}

/**
 * Reading notes, newest first.
 *
 * Sorting happens HERE, not in the content file. That's what makes the spec
 * requirement true: a back-dated note added at the end of the array still
 * lands in the right chronological position.
 */
export async function getReadingNotes(): Promise<ReadingNote[]> {
  return byDateDesc(readingNotes, (n) => n.dateRead);
}

/** One note by slug, or null. Used by the note detail route. */
export async function getReadingNote(
  slug: string,
): Promise<ReadingNote | null> {
  return readingNotes.find((note) => note.slug === slug) ?? null;
}

/** Every note slug — feeds generateStaticParams so each note prerenders. */
export async function getReadingNoteSlugs(): Promise<string[]> {
  return readingNotes.map((note) => note.slug);
}
