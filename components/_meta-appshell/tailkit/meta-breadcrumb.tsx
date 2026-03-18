"use client";

/**
 * Tailkit-style path breadcrumb — chevrons, workspace root, semantic tokens.
 */
import Link from "next/link";

function ChevronRight({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export type MetaBreadcrumbProps = {
  pathname: string;
  /** First crumb (e.g. /demo) */
  homeHref?: string;
  homeLabel?: string;
  /** Skip this many path segments after split (e.g. 1 if home is /demo and path is /demo/glossary) */
  stripPrefixSegments?: number;
  className?: string;
};

function formatSegment(seg: string) {
  return decodeURIComponent(seg.replace(/-/g, " "));
}

export function MetaBreadcrumb({
  pathname,
  homeHref = "/",
  homeLabel = "Home",
  stripPrefixSegments = 0,
  className = "",
}: MetaBreadcrumbProps) {
  const segments = pathname.split("/").filter(Boolean);
  const rest =
    stripPrefixSegments > 0 ? segments.slice(stripPrefixSegments) : segments;
  const homeParts = homeHref.split("/").filter(Boolean);
  const crumbs: { label: string; href: string; current: boolean }[] = [];

  if (homeHref && homeLabel) {
    const atHome = pathname === homeHref || pathname === `${homeHref}/`;
    crumbs.push({
      label: homeLabel,
      href: homeHref,
      current: atHome && rest.length === 0,
    });
  }

  for (let i = 0; i < rest.length; i++) {
    const href =
      "/" + [...homeParts, ...rest.slice(0, i + 1)].join("/");
    crumbs.push({
      label: formatSegment(rest[i]),
      href,
      current: i === rest.length - 1,
    });
  }

  if (crumbs.length === 0) return null;

  return (
    <nav
      className={`hidden min-w-0 max-w-full truncate text-sm lg:block ${className}`}
      aria-label="Breadcrumb"
    >
      <ol className="flex flex-wrap items-center gap-0.5">
        {crumbs.map((c, i) => (
          <li key={`${c.href}-${i}`} className="flex min-w-0 items-center gap-0.5">
            {i > 0 ? (
              <ChevronRight className="size-3.5 shrink-0 text-border-strong opacity-70" />
            ) : null}
            {c.current ? (
              <span
                className="truncate px-0.5 font-medium capitalize tracking-tight text-foreground"
                aria-current="page"
              >
                {c.label}
              </span>
            ) : (
              <Link
                href={c.href}
                className="truncate rounded px-0.5 capitalize text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
              >
                {c.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
