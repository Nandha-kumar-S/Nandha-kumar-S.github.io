import type { Metadata } from "next";
import {
  Card,
  CardGrid,
  CardHeader,
  Container,
  Meta,
  OutboundLink,
  PageTitle,
  formatDate,
} from "@/components/ui";
import { getTalks } from "@/lib/content";

export const metadata: Metadata = {
  title: "Presentations",
  description: "Talks and poster presentations.",
};

/**
 * Talks and poster presentations. Hackathon wins live in the Hackathons
 * section of /projects — they're built things, not presentations — even when,
 * like SCDM 2026, a poster and a hackathon came out of the same work.
 *
 * The data type is still called `Talk` internally; only the visible label
 * changed. Renaming the type would touch every file that uses it for no
 * visible difference.
 */
export default async function PresentationsPage() {
  const talks = await getTalks();

  return (
    <Container wide>
      <PageTitle
        title="presentations"
        intro="Talks and poster presentations."
      />

      {talks.length === 0 ? (
        <p className="text-ink-muted">Nothing published yet.</p>
      ) : (
        <div className="pt-4">
          <CardGrid>
            {talks.map((talk) => (
              <Card key={talk.slug}>
                <CardHeader
                  title={talk.title}
                  meta={
                    <Meta>
                      {talk.venue} · {formatDate(talk.date)}
                    </Meta>
                  }
                />
                <p className="mt-2.5 text-sm">{talk.summary}</p>
                {talk.audience ? (
                  <p className="mt-2.5 text-sm text-ink-muted">{talk.audience}</p>
                ) : null}
                {talk.link ? (
                  <div className="mt-4 text-sm">
                    <OutboundLink href={talk.link.url}>
                      {talk.link.label}
                    </OutboundLink>
                  </div>
                ) : null}
              </Card>
            ))}
          </CardGrid>
        </div>
      )}
    </Container>
  );
}
