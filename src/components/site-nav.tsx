"use client";

/**
 * Primary navigation.
 *
 * Plain nouns — Projects, Blogs, Presentations, About — the words a recruiter scans a
 * portfolio header for. (These replaced a verb set, Building/Writing/Reading/
 * Speaking, which read as clever but made each tab's contents a guess.)
 *
 * Reading is deliberately absent: the page is parked in `app/_reading/`. See
 * the note there for how to bring it back.
 *
 * Client component only because the active link depends on the current URL.
 * Keep "use client" this far down the tree; everything above it stays static.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/projects", label: "Projects" },
  { href: "/blogs", label: "Blogs" },
  // "Presentations", not "Talks": the page holds poster presentations too,
  // and a poster isn't a talk.
  { href: "/presentations", label: "Presentations" },
  { href: "/about", label: "About" },
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary">
      <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
        {NAV_ITEMS.map((item) => {
          // Nested routes keep their parent highlighted, so a future
          // /blogs/<slug> would still mark "Blogs" as current.
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "text-ink underline decoration-1 underline-offset-[5px]"
                    : "text-ink-muted transition-colors hover:text-ink"
                }
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
