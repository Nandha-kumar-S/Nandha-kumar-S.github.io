import type { Metadata } from "next";
import {
  HackathonsSection,
  OpenSourceSection,
  PackagesSection,
  PersonalProjectsSection,
  PublicationsSection,
  WorkExperienceSection,
} from "@/components/building-sections";
import { SectionNav } from "@/components/section-nav";
import { Container, PageTitle } from "@/components/ui";
import {
  getHackathonWins,
  getOpenSourceContributions,
  getPackages,
  getPersonalProjects,
  getPublications,
  getWorkProjects,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Professional work, personal projects, hackathons, packages, and open source.",
};

/**
 * Every Building group on one scrollable page.
 *
 * Previously five routes under /building/*. Each group holds only a handful of
 * entries, and tabs holding one or two items each read as sparse — one page
 * reads as substantial. The sticky strip gives direct access to any group
 * without scrolling, so nothing was lost by merging.
 *
 * Publications is conditional: no papers means no section and no nav entry.
 * When the first paper lands in `publications`, both appear on their own — but
 * add "and research papers" to the description and intro by hand.
 *
 * To split a group back out once it outgrows this page: give it a route that
 * renders its section component, and swap that entry's nav `id` for an `href`.
 */
export default async function BuildingPage() {
  const [work, personal, contributions, hackathons, packages, publications] =
    await Promise.all([
      getWorkProjects(),
      getPersonalProjects(),
      getOpenSourceContributions(),
      getHackathonWins(),
      getPackages(),
      getPublications(),
    ]);

  const navItems = [
    { id: "work", label: "Work Experience", count: work.length },
    { id: "personal", label: "Personal Projects", count: personal.length },
    { id: "hackathons", label: "Hackathons", count: hackathons.length },
    // Same test PublicationsSection uses to render nothing — the two must
    // agree, or the strip would link to an anchor that doesn't exist.
    ...(publications.length > 0
      ? [
          {
            id: "publications",
            label: "Publications",
            count: publications.length,
          },
        ]
      : []),
    { id: "packages", label: "Packages", count: packages.length },
    {
      id: "open-source",
      label: "Open Source Contributions",
      count: contributions.length,
    },
  ];

  return (
    <Container wide>
      <PageTitle
        title="projects"
        intro="Professional work, personal projects, hackathons, packages, and open source."
      />

      <SectionNav items={navItems} />

      {/*
        Order is strongest-signal first. Hackathons sit third, not near the
        bottom, so the competition wins land on the first scroll. Open source
        goes last: two entries, and not expected to grow.

        This order must match `navItems` above, or the strip's left-to-right
        order stops matching the page's top-to-bottom order.
      */}
      <div className="pt-10">
        <WorkExperienceSection projects={work} />
        <PersonalProjectsSection projects={personal} />
        <HackathonsSection wins={hackathons} />
        {/* Papers ahead of packages — they carry more weight for research
            roles. Renders nothing while there are none. */}
        <PublicationsSection publications={publications} />
        <PackagesSection packages={packages} />
        <OpenSourceSection contributions={contributions} />
      </div>
    </Container>
  );
}
