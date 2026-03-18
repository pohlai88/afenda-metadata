"use client";

/**
 * Wide collapsible sidebar — same behavior as tailkit meta-wide-nav:
 * primary links + collapsible group (indented sublinks) + sectioned links.
 * No @headlessui: collapse uses CSS grid transition.
 */

import Link from "next/link";
import { useCallback, useMemo, useState, type ReactNode } from "react";

export type WideNavMatch = "exact" | "prefix";

export type WideNavSublink = {
  href: string;
  title: string;
  match?: WideNavMatch;
};

export type WideNavPrimaryLink = {
  kind: "link";
  href: string;
  title: string;
  match?: WideNavMatch;
  icon: "dashboard" | "user" | "cog" | "external";
};

export type WideNavPrimaryGroup = {
  kind: "group";
  id: string;
  title: string;
  links: WideNavSublink[];
};

export type WideNavPrimary = WideNavPrimaryLink | WideNavPrimaryGroup;

export type WideNavSectionLink = {
  href: string;
  title: string;
  match?: WideNavMatch;
  icon: "dashboard" | "user" | "cog" | "external";
  /** Omit section link entirely when false */
  show?: boolean;
};

export type WideNavSection = {
  heading: string;
  links: WideNavSectionLink[];
};

/** Tailkit a-l-various-01–style: mark + title, links home */
export type CollapsibleSidebarBrand = {
  homeHref: string;
  /** e.g. "Metadata Catalog" */
  title: string;
};

/** Fixed bottom action (user settings) */
export type CollapsibleSidebarFooter = {
  userConfig: {
    href: string;
    title?: string;
  };
};

export type CollapsibleSidebarLayout = {
  /** Top: brand title link */
  brand?: CollapsibleSidebarBrand;
  primary: WideNavPrimary[];
  sections: WideNavSection[];
  /** Bottom: user config link */
  footer?: CollapsibleSidebarFooter;
};

/** Sidebar typography — app sans for UI; serif only for brand lockup */
const sb = {
  /** Product / workspace title */
  brand: "font-serif text-base font-semibold leading-tight tracking-tight text-foreground",
  /** Top-level nav rows (dashboard, group trigger, section links, footer) */
  nav: "font-sans text-sm font-medium leading-5",
  /** Nested items under a group */
  sub: "font-sans text-sm font-medium leading-5",
  /** Section labels (Site, Account, …) */
  overline:
    "font-sans text-[0.6875rem] font-semibold uppercase leading-4 tracking-[0.07em] text-muted-foreground",
} as const;

function pathActive(pathname: string, href: string, match: WideNavMatch = "prefix") {
  if (match === "exact") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function groupChildActive(pathname: string, links: WideNavSublink[]) {
  return links.some((l) => pathActive(pathname, l.href, l.match ?? "prefix"));
}

function PrimaryIcon({ name }: { name: WideNavPrimaryLink["icon"] }) {
  const c = "inline-block size-5 shrink-0";
  switch (name) {
    case "dashboard":
      return (
        <svg viewBox="0 0 20 20" fill="currentColor" className={c} aria-hidden>
          <path
            fillRule="evenodd"
            d="M9.293 2.293a1 1 0 011.414 0l7 7A1 1 0 0117 11h-1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-3a1 1 0 00-1-1H9a1 1 0 00-1 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-6H3a1 1 0 01-.707-1.707l7-7z"
            clipRule="evenodd"
          />
        </svg>
      );
    case "user":
      return (
        <svg viewBox="0 0 20 20" fill="currentColor" className={c} aria-hidden>
          <path
            fillRule="evenodd"
            d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
            clipRule="evenodd"
          />
        </svg>
      );
    case "cog":
      return (
        <svg viewBox="0 0 20 20" fill="currentColor" className={c} aria-hidden>
          <path
            fillRule="evenodd"
            d="M7.84 1.804A1 1 0 0 1 8.82 1h2.36a1 1 0 0 1 .98.804l.331 1.652a6.993 6.993 0 0 1 1.929 1.115l1.598-.54a1 1 0 0 1 1.186.447l1.18 2.044a1 1 0 0 1-.205 1.251l-1.267 1.113a7.047 7.047 0 0 1 0 2.228l1.267 1.113a1 1 0 0 1 .206 1.25l-1.18 2.045a1 1 0 0 1-1.187.447l-1.598-.54a6.993 6.993 0 0 1-1.929 1.115l-.33 1.652a1 1 0 0 1-.98.804H8.82a1 1 0 0 1-.98-.804l-.331-1.652a6.993 6.993 0 0 1-1.929-1.115l-1.598.54a1 1 0 0 1-1.186-.447l-1.18-2.044a1 1 0 0 1 .205-1.251l1.267-1.114a7.05 7.05 0 0 1 0-2.227L1.821 7.773a1 1 0 0 1-.206-1.25l1.18-2.045a1 1 0 0 1 1.187-.447l1.598.54A6.992 6.992 0 0 1 7.51 3.456l.33-1.652ZM10 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
            clipRule="evenodd"
          />
        </svg>
      );
    case "external":
      return (
        <svg viewBox="0 0 20 20" fill="currentColor" className={c} aria-hidden>
          <path d="M12.232 4.232a2.5 2.5 0 013.536 3.536l-1.225 1.224a.75.75 0 101.061 1.06l1.224-1.224a4 4 0 00-5.656-5.656l-3.89 3.89a4 4 0 105.656 5.656l3.89-3.89a.75.75 0 10-1.06-1.061l-3.89 3.89a2.5 2.5 0 11-3.535-3.536l3.89-3.89z" />
        </svg>
      );
    default: {
      const _e: never = name;
      return _e;
    }
  }
}

function CatalogIcon() {
  return (
    <svg
      className="inline-block size-5 shrink-0"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
      />
    </svg>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <span
      className={`shrink-0 opacity-70 transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
    >
      <svg className="inline-block size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
        <path
          fillRule="evenodd"
          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
          clipRule="evenodd"
        />
      </svg>
    </span>
  );
}

function SubLink({
  href,
  active,
  onClick,
  children,
}: {
  href: string;
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`flex items-center rounded-md px-3 py-2 transition-colors ${sb.sub} ${
        active
          ? "bg-mck-200/90 text-accent-strong dark:bg-mck-700/80 dark:text-accent"
          : "text-mck-600 hover:bg-mck-100/90 hover:text-mck-950 dark:text-mck-400 dark:hover:bg-mck-800/50 dark:hover:text-mck-100"
      }`}
    >
      <span className="grow">{children}</span>
    </Link>
  );
}

const linkBase =
  `group flex min-h-9 items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors ${sb.nav}`;
const linkIdle =
  "text-mck-700 hover:bg-mck-200/50 dark:text-mck-200 dark:hover:bg-mck-800/50";
const linkActive = "text-accent-strong dark:text-accent";
const iconIdle =
  "text-mck-400 group-hover:text-mck-800 dark:group-hover:text-mck-50";
const iconActive = "text-accent dark:text-accent";

export function CollapsibleSidebarNav({
  pathname,
  layout,
  onNavigate,
  className = "",
  ariaLabel = "Workspace",
}: {
  pathname: string;
  layout: CollapsibleSidebarLayout;
  onNavigate?: () => void;
  className?: string;
  ariaLabel?: string;
}) {
  const navCb = useCallback(() => onNavigate?.(), [onNavigate]);

  const groups = useMemo(
    () => layout.primary.filter((p): p is WideNavPrimaryGroup => p.kind === "group"),
    [layout.primary],
  );

  /** 'closed' = user collapsed; routes under group still force open until pathname leaves */
  const [groupPref, setGroupPref] = useState<Record<string, "open" | "closed">>({});

  const groupIsOpen = useCallback(
    (g: WideNavPrimaryGroup) =>
      groupChildActive(pathname, g.links) || groupPref[g.id] !== "closed",
    [pathname, groupPref],
  );

  const toggleGroup = (id: string) => {
    const g = groups.find((x) => x.id === id);
    if (!g) return;
    const open = groupIsOpen(g);
    setGroupPref((p) => ({ ...p, [id]: open ? "closed" : "open" }));
  };

  const brand = layout.brand;
  const foot = layout.footer;

  return (
    <div
      className={`appshell-wide-nav flex h-full min-h-0 w-full min-w-0 max-w-[16rem] flex-col border-r border-border/80 font-sans antialiased dark:border-mck-800/60 ${className}`}
    >
      {brand ? (
        <header className="shrink-0 border-b border-border/90 px-4 py-5 dark:border-mck-800/90">
          <Link
            href={brand.homeHref}
            onClick={navCb}
            className="block rounded-lg px-1 py-0.5 outline-none ring-ring transition-colors hover:bg-mck-200/40 focus-visible:ring-2 dark:hover:bg-mck-900/60"
          >
            <span className={`block min-w-0 ${sb.brand}`}>{brand.title}</span>
          </Link>
        </header>
      ) : null}

      <nav
        className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto overscroll-contain p-3"
        aria-label={ariaLabel}
      >
        {layout.primary.map((row) => {
        if (row.kind === "link") {
          const active = pathActive(pathname, row.href, row.match ?? "prefix");
          return (
            <Link
              key={row.href}
              href={row.href}
              onClick={navCb}
              className={`${linkBase} ${active ? linkActive : linkIdle}`}
            >
              <span className={active ? iconActive : iconIdle}>
                <PrimaryIcon name={row.icon} />
              </span>
              <span className="min-w-0 grow">{row.title}</span>
            </Link>
          );
        }

        const open = groupIsOpen(row);

        return (
          <div key={row.id} className="space-y-0.5">
            <button
              type="button"
              id={`collapsible-nav-${row.id}`}
              onClick={() => toggleGroup(row.id)}
              className={`group flex min-h-9 w-full items-center gap-2 rounded-lg border border-transparent px-2 py-1.5 text-left text-mck-700 hover:bg-mck-200/50 dark:text-mck-200 dark:hover:bg-mck-800/50 ${sb.nav}`}
              aria-expanded={open}
            >
              <span className="flex flex-none items-center text-mck-400 group-hover:text-mck-700 dark:text-mck-500 dark:group-hover:text-mck-300">
                <CatalogIcon />
              </span>
              <span className="min-w-0 grow">{row.title}</span>
              <Chevron open={open} />
            </button>

            <div
              className={`grid transition-[grid-template-rows] duration-150 ease-out ${
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div
                  className={`relative ml-2 border-l border-border pl-2 dark:border-mck-700 ${
                    open ? "opacity-100" : "opacity-0"
                  } transition-opacity duration-150`}
                >
                  {row.links.map((l) => (
                    <SubLink
                      key={l.href}
                      href={l.href}
                      active={pathActive(pathname, l.href, l.match ?? "prefix")}
                      onClick={navCb}
                    >
                      {l.title}
                    </SubLink>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {layout.sections.map((section) => {
        const visible = section.links.filter((l) => l.show !== false);
        if (visible.length === 0) return null;
        return (
          <div key={section.heading}>
            <h4 className={`mx-1 pt-4 pb-1.5 ${sb.overline}`}>{section.heading}</h4>
            {visible.map((l) => {
              const active = pathActive(pathname, l.href, l.match ?? "prefix");
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={navCb}
                  className={`${linkBase} mb-0.5 ${active ? linkActive : linkIdle}`}
                >
                  <span className={active ? iconActive : iconIdle}>
                    <PrimaryIcon name={l.icon} />
                  </span>
                  <span>{l.title}</span>
                </Link>
              );
            })}
          </div>
        );
      })}
      </nav>

      {foot ? (
        <footer className="shrink-0 border-t border-border/90 p-3 dark:border-mck-800/90">
          <Link
            href={foot.userConfig.href}
            onClick={navCb}
            className={`${linkBase} w-full ${pathActive(pathname, foot.userConfig.href, "prefix") ? linkActive : linkIdle}`}
          >
            <span
              className={
                pathActive(pathname, foot.userConfig.href, "prefix")
                  ? iconActive
                  : iconIdle
              }
            >
              <PrimaryIcon name="user" />
            </span>
            <span>{foot.userConfig.title ?? "User config"}</span>
          </Link>
        </footer>
      ) : null}
    </div>
  );
}
