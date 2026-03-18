"use client";

/**
 * Sticky app top bar — layout inspired by tailkit meta-top-header:
 * left (menu + breadcrumb + mobile title), center search, right (theme + user).
 * No @headlessui: dropdown via state + click-outside.
 */

import Link from "next/link";
import { useTheme } from "next-themes";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AfendaMark } from "@/components/afenda-mark";

function MenuIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20" aria-hidden>
      <path
        fillRule="evenodd"
        d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function SearchIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
      />
    </svg>
  );
}

function PathBreadcrumb({ pathname }: { pathname: string }) {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return null;
  const crumbs = segments.map((seg, i) => ({
    label: decodeURIComponent(seg.replace(/-/g, " ")),
    href: "/" + segments.slice(0, i + 1).join("/"),
  }));
  return (
    <nav
      className="hidden min-w-0 max-w-full truncate text-sm lg:block"
      aria-label="Breadcrumb"
    >
      <ol className="flex flex-wrap items-center gap-1 text-muted-foreground">
        {crumbs.map((c, i) => (
          <li key={c.href} className="flex items-center gap-1">
            {i > 0 ? <span className="text-border">/</span> : null}
            {i === crumbs.length - 1 ? (
              <span className="font-medium capitalize text-foreground">{c.label}</span>
            ) : (
              <Link
                href={c.href}
                className="capitalize transition-colors hover:text-foreground"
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

function HeaderThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) {
    return (
      <span className="inline-flex size-9 rounded-lg border border-border bg-surface-muted" aria-hidden />
    );
  }
  const dark = resolvedTheme === "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground dark:border-mck-700 dark:bg-mck-900/80 dark:hover:bg-mck-800"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {dark ? (
        <svg className="size-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
          <path
            fillRule="evenodd"
            d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
            clipRule="evenodd"
          />
        </svg>
      ) : (
        <svg className="size-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
          <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
        </svg>
      )}
    </button>
  );
}

export type MetaTopHeaderProps = {
  pathname: string;
  /** Mobile lockup + fallback title */
  workspaceTitle?: string;
  workspaceHref?: string;
  userLabel: string;
  profileHref: string;
  onSignOut: () => void | Promise<void>;
  /** Mobile: toggles wide nav panel */
  onMobileMenuClick?: () => void;
  mobileMenuOpen?: boolean;
  /** Desktop (lg+): optional wide-nav collapse */
  onDesktopNavToggle?: (open: boolean) => void;
  desktopNavOpen?: boolean;
  showDesktopNavToggle?: boolean;
  /** ⌘K / search — wire to command palette */
  onSearchClick?: () => void;
  searchPlaceholder?: string;
  /** Replace path breadcrumb */
  breadcrumb?: ReactNode;
  className?: string;
};

export function MetaTopHeader({
  pathname,
  workspaceTitle = "Metadata Catalog",
  workspaceHref = "/",
  userLabel,
  profileHref,
  onSignOut,
  onMobileMenuClick,
  mobileMenuOpen,
  onDesktopNavToggle,
  desktopNavOpen = true,
  showDesktopNavToggle = true,
  onSearchClick,
  searchPlaceholder = "Search workspace…",
  breadcrumb,
  className = "",
}: MetaTopHeaderProps) {
  const [userOpen, setUserOpen] = useState(false);
  const userRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function close(e: MouseEvent) {
      if (!userRef.current?.contains(e.target as Node)) setUserOpen(false);
    }
    if (userOpen) {
      document.addEventListener("mousedown", close);
      return () => document.removeEventListener("mousedown", close);
    }
  }, [userOpen]);

  const search = useCallback(() => onSearchClick?.(), [onSearchClick]);

  return (
    <header
      id="meta-top-header"
      className={`appshell-top-header-glass sticky top-0 z-30 flex h-14 shrink-0 items-center border-b border-border/70 dark:border-mck-800/50 sm:h-16 ${className}`}
    >
      <div className="flex h-full w-full items-center gap-2 px-3 sm:gap-3 sm:px-4 lg:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
          {showDesktopNavToggle && onDesktopNavToggle ? (
            <div className="hidden lg:block">
              <button
                type="button"
                onClick={() => onDesktopNavToggle(!desktopNavOpen)}
                className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-2.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted dark:border-mck-700 dark:bg-mck-900 dark:hover:bg-mck-800"
                aria-expanded={desktopNavOpen}
                title={desktopNavOpen ? "Collapse navigation" : "Expand navigation"}
              >
                <MenuIcon />
              </button>
            </div>
          ) : null}

          {onMobileMenuClick ? (
            <div className="lg:hidden">
              <button
                type="button"
                onClick={onMobileMenuClick}
                className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-2.5 py-2 text-foreground dark:border-mck-700 dark:bg-mck-900"
                aria-expanded={mobileMenuOpen}
                aria-label="Open navigation menu"
              >
                <MenuIcon />
              </button>
            </div>
          ) : null}

          <div className="min-w-0 flex-1 lg:max-w-[min(100%,28rem)]">
            {breadcrumb ?? <PathBreadcrumb pathname={pathname} />}
          </div>

          <Link
            href={workspaceHref}
            className="inline-flex shrink-0 items-center gap-2 font-sans text-sm font-semibold text-foreground lg:hidden"
          >
            <AfendaMark size={20} title="" className="text-accent" />
            <span className="hidden max-w-[10rem] truncate sm:inline">{workspaceTitle}</span>
          </Link>
        </div>

        <div className="pointer-events-none absolute left-1/2 top-1/2 hidden w-full max-w-md -translate-x-1/2 -translate-y-1/2 px-4 md:pointer-events-auto lg:block">
          <button
            type="button"
            onClick={search}
            className="flex w-full items-center gap-2 rounded-lg border border-border bg-surface-muted/80 py-2 pl-3 pr-3 text-left text-sm text-muted-foreground shadow-sm transition hover:border-border-strong hover:bg-surface-muted dark:border-mck-700 dark:bg-mck-900/60 dark:hover:bg-mck-800/80"
          >
            <SearchIcon className="size-4 shrink-0 opacity-60" />
            <span className="min-w-0 flex-1 truncate">{searchPlaceholder}</span>
            <kbd className="hidden shrink-0 rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline dark:border-mck-600 dark:bg-mck-950">
              ⌘K
            </kbd>
          </button>
        </div>

        <div className="flex flex-1 items-center justify-end gap-1 sm:gap-2">
          <button
            type="button"
            onClick={search}
            className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-background text-foreground md:hidden dark:border-mck-700 dark:bg-mck-900"
            aria-label="Search"
          >
            <SearchIcon />
          </button>
          <HeaderThemeToggle />
          <div className="relative" ref={userRef}>
            <button
              type="button"
              onClick={() => setUserOpen((o) => !o)}
              className="inline-flex max-w-[10rem] items-center gap-1.5 rounded-lg border border-border bg-background px-2 py-1.5 text-sm font-medium text-foreground sm:max-w-[12rem] dark:border-mck-700 dark:bg-mck-900"
              aria-expanded={userOpen}
              aria-haspopup="menu"
            >
              <svg
                className="size-5 shrink-0 sm:hidden"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-5.5-2.5a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM10 12a5.99 5.99 0 00-4.793 2.39A6.483 6.483 0 0010 16.5a6.483 6.483 0 004.793-2.11A5.99 5.99 0 0010 12z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="hidden truncate sm:inline" title={userLabel}>
                {userLabel}
              </span>
              <svg
                className="hidden size-4 opacity-50 sm:inline"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            {userOpen ? (
              <div
                className="absolute right-0 z-[80] mt-2 w-48 origin-top-right rounded-lg border border-border bg-surface-elevated py-1 shadow-lg dark:border-mck-700 dark:bg-mck-900 dark:shadow-black/40"
                role="menu"
              >
                <Link
                  href={profileHref}
                  className="flex w-full items-center px-3 py-2 text-left text-sm font-medium text-foreground hover:bg-surface-muted dark:hover:bg-mck-800"
                  role="menuitem"
                  onClick={() => setUserOpen(false)}
                >
                  Profile & settings
                </Link>
                <button
                  type="button"
                  className="flex w-full items-center px-3 py-2 text-left text-sm font-medium text-foreground hover:bg-surface-muted dark:hover:bg-mck-800"
                  role="menuitem"
                  onClick={() => {
                    setUserOpen(false);
                    void onSignOut();
                  }}
                >
                  Sign out
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
