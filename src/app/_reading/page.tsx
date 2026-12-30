import type { Metadata } from "next";
import Link from "next/link";
import {
  Card,
  CardGrid,
  CardHeader,
  Container,
  Meta,
  PageTitle,
  formatDate,
} from "@/components/ui";
import { getReadingNotes } from "@/lib/content";

/**
 * PARKED — not part of the live site.
 *
 * The leading underscore on `_reading/` makes this a Next.js "private folder":
 * the router ignores it and everything under it, so neither this page nor the
 * per-note pages are built or deployed. The code and the notes in
 * content/data.ts are kept intact so the section can come back.
 *
 * To restore: rename `_reading/` back to `reading/`, and re-add
 * `{ href: "/reading", label: "Reading" }` to NAV_ITEMS in site-nav.tsx.
 */
export const metadata: Metadata = {
  title: "Reading Notes",
  description: "Research papers, with notes on each.",
};

export default async function ReadingPage() {
  const notes = await getReadingNotes();

  return (
    <Container wide>
      <PageTitle
        title="reading"
        intro="Research papers, with notes on each."
      />

      {notes.length === 0 ? (
        <p className="text-ink-muted">No notes published yet.</p>
      ) : (
        <div className="pt-4">
          <CardGrid>
            {notes.map((note) => (
              <Card key={note.slug}>
                <CardHeader
                  title={
                    <Link
                      href={`/reading/${note.slug}`}
                      className="underline decoration-rule underline-offset-4 transition-colors hover:decoration-ink"
                    >
                      {note.paperTitle}
                    </Link>
                  }
                  meta={<Meta>{formatDate(note.dateRead)}</Meta>}
                />
                <p className="mt-2.5 text-sm text-ink-muted">{note.problem}</p>
              </Card>
            ))}
          </CardGrid>
        </div>
      )}
    </Container>
  );
}
