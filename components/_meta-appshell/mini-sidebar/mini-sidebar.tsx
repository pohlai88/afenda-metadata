"use client";

import Link from "next/link";
import { AfendaMark } from "@/components/afenda-mark";

/** Built-in rail icons. Extend the switch in `RailIcon` if you add ids here. */
export type RailIconId =
  | "dashboard"
  | "glossary"
  | "entities"
  | "slices"
  | "users"
  | "cog"
  | "chart";

export type RailLink = {
  id: string;
  href: string;
  title: string;
  icon: RailIconId;
  /** `exact` = pathname === href; `prefix` = href or subpaths */
  match?: "exact" | "prefix";
};

export type RailBody = { label: string; links: RailLink[] };

export type RailLayout = {
  header: { homeHref: string; ariaLabel?: string };
  bodies: RailBody[];
  footer: { logout: boolean; logoutTitle?: string };
};

export function linkActive(pathname: string, link: RailLink): boolean {
  const match = link.match ?? "prefix";
  if (match === "exact") return pathname === link.href;
  return pathname === link.href || pathname.startsWith(`${link.href}/`);
}

const iconClass = "inline-block size-[1.125rem] shrink-0";

function RailIcon({ id }: { id: RailIconId }) {
  switch (id) {
    case "dashboard":
      return (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20" aria-hidden>
          <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
        </svg>
      );
    case "glossary":
      return (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20" aria-hidden>
          <path
            fillRule="evenodd"
            d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z"
            clipRule="evenodd"
          />
          <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
        </svg>
      );
    case "entities":
      return (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20" aria-hidden>
          <path
            fillRule="evenodd"
            d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
            clipRule="evenodd"
          />
        </svg>
      );
    case "slices":
      return (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20" aria-hidden>
          <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
        </svg>
      );
    case "users":
      return (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20" aria-hidden>
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-5.5-2.5a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM10 12a5.99 5.99 0 00-4.793 2.39A6.483 6.483 0 0010 16.5a6.483 6.483 0 004.793-2.11A5.99 5.99 0 0010 12z"
            clipRule="evenodd"
          />
        </svg>
      );
    case "cog":
      return (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20" aria-hidden>
          <path
            fillRule="evenodd"
            d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z"
            clipRule="evenodd"
          />
        </svg>
      );
    case "chart":
      return (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20" aria-hidden>
          <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
        </svg>
      );
    default: {
      const _exhaustive: never = id;
      return _exhaustive;
    }
  }
}

function SignOutIcon() {
  return (
    <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20" aria-hidden>
      <path
        fillRule="evenodd"
        d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/** a-l-dark-sidebar-06 style: soft pills, no divider lines */
const railItem =
  "mx-auto flex size-10 items-center justify-center rounded-xl outline-none transition-[color,background-color,box-shadow] duration-200 focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-mck-950";

function railItemClass(active: boolean) {
  if (active) {
    return `${railItem} bg-accent/20 text-accent shadow-[inset_0_0_0_1px_oklch(0.65_0.14_200/0.4)]`;
  }
  return `${railItem} text-mck-400 hover:bg-white/[0.07] hover:text-mck-100`;
}

export function MiniSidebar({
  pathname,
  layout,
  onNavigate,
  onSignOut,
  className = "",
}: {
  pathname: string;
  layout: RailLayout;
  onNavigate?: () => void;
  onSignOut?: () => void | Promise<void>;
  className?: string;
}) {
  const close = () => onNavigate?.();
  const bodies = layout.bodies.filter((b) => b.links.length > 0);

  return (
    <div
      className={`appshell-mini-rail flex w-[3.75rem] shrink-0 flex-col ${className}`}
      aria-label="App rail"
    >
      <div className="flex flex-none justify-center pt-4 pb-2">
        <Link
          href={layout.header.homeHref}
          onClick={close}
          className="flex size-11 items-center justify-center rounded-2xl text-accent transition-colors hover:bg-white/[0.06] hover:text-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2 focus-visible:ring-offset-mck-950"
          aria-label={layout.header.ariaLabel ?? "Home"}
        >
          <AfendaMark size={24} title="" className="text-accent" />
        </Link>
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-1.5 pb-2">
        {bodies.map((body, index) => (
          <nav
            key={`${body.label}-${index}`}
            className={`flex flex-col gap-1 ${index > 0 ? "mt-5" : ""}`}
            aria-label={body.label}
          >
            {body.links.map((link) => {
              const on = linkActive(pathname, link);
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={close}
                  className={railItemClass(on)}
                  aria-current={on ? "page" : undefined}
                  title={link.title}
                >
                  <RailIcon id={link.icon} />
                </Link>
              );
            })}
          </nav>
        ))}
      </div>

      {layout.footer.logout ? (
        <div className="mt-auto flex flex-none flex-col px-1.5 pb-4 pt-3">
          <button
            type="button"
            onClick={() => {
              close();
              void onSignOut?.();
            }}
            className={`${railItemClass(false)} opacity-90 hover:opacity-100`}
            title={layout.footer.logoutTitle ?? "Log out"}
          >
            <SignOutIcon />
          </button>
        </div>
      ) : null}
    </div>
  );
}
