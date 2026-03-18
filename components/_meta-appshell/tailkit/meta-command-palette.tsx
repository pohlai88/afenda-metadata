"use client";

/**
 * Tailkit **a-c-command-palettes-06** — Boxed with Info:
 * framed modal, search rail, each row = title + description + trailing hint, keyboard footer.
 */
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

export type CommandPaletteIconId =
  | "home"
  | "book"
  | "cube"
  | "layers"
  | "user"
  | "sparkles";

function RowIcon({ id }: { id?: CommandPaletteIconId }) {
  const c = "size-5 shrink-0 text-muted-foreground opacity-80";
  switch (id) {
    case "home":
      return (
        <svg className={c} fill="currentColor" viewBox="0 0 20 20" aria-hidden>
          <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
        </svg>
      );
    case "book":
      return (
        <svg className={c} fill="currentColor" viewBox="0 0 20 20" aria-hidden>
          <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
        </svg>
      );
    case "cube":
      return (
        <svg className={c} fill="currentColor" viewBox="0 0 20 20" aria-hidden>
          <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
        </svg>
      );
    case "layers":
      return (
        <svg className={c} fill="currentColor" viewBox="0 0 20 20" aria-hidden>
          <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
        </svg>
      );
    case "user":
      return (
        <svg className={c} fill="currentColor" viewBox="0 0 20 20" aria-hidden>
          <path
            fillRule="evenodd"
            d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
            clipRule="evenodd"
          />
        </svg>
      );
    case "sparkles":
      return (
        <svg className={c} fill="currentColor" viewBox="0 0 20 20" aria-hidden>
          <path d="M5 3a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V7H3a1 1 0 010-2h1V4a1 1 0 011-1zm6 0a1 1 0 011 1v.532l.894.447a1 1 0 00.894 0L15 4.732V4a1 1 0 112 0v.732l1.447.723a1 1 0 01.553.894V7a1 1 0 01-1 1h-.532l-.447.894a1 1 0 00 0 .894l.447.894H17a1 1 0 011 1v1a1 1 0 01-1 1h-.532l-.723 1.447a1 1 0 01-.894.553H14a1 1 0 01-1-1v-.532l-.894-.447a1 1 0 00-.894 0L10 15.268V16a1 1 0 11-2 0v-.732l-1.447-.723a1 1 0 00-.894-.553H5a1 1 0 01-1-1v-1a1 1 0 011-1h.532l.723-1.447a1 1 0 00-.553-.894L5.732 10H5a1 1 0 01-1-1V8a1 1 0 011-1h.732l.447-.894a1 1 0 00-.553-.894L5.732 4H5a1 1 0 01-1-1V2z" />
        </svg>
      );
    default:
      return (
        <svg className={c} fill="currentColor" viewBox="0 0 20 20" aria-hidden>
          <path
            fillRule="evenodd"
            d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
            clipRule="evenodd"
          />
        </svg>
      );
  }
}

export type CommandPaletteItem = {
  id: string;
  title: string;
  /** Info line — Tailkit 06 “boxed with info” */
  description?: string;
  /** Trailing label e.g. “Jump to”, “Action” */
  hint?: string;
  icon?: CommandPaletteIconId;
  iconNode?: ReactNode;
  href?: string;
  keywords?: string[];
  group?: string;
  onSelect?: () => void;
};

const defaultDemoItems: CommandPaletteItem[] = [
  {
    id: "dashboard",
    title: "Dashboard",
    description: "Workspace overview and catalog entry",
    hint: "Jump to",
    href: "/demo",
    icon: "home",
    keywords: ["home", "start"],
    group: "Navigation",
  },
  {
    id: "glossary",
    title: "Glossary",
    description: "Terms and definitions across the catalog",
    hint: "Jump to",
    href: "/demo/glossary",
    icon: "book",
    group: "Navigation",
  },
  {
    id: "entities",
    title: "Entities",
    description: "Entity types and relationships",
    hint: "Jump to",
    href: "/demo/entities",
    icon: "cube",
    group: "Navigation",
  },
  {
    id: "slices",
    title: "Slices",
    description: "Data slices and dimensional cuts",
    hint: "Jump to",
    href: "/demo/slices",
    icon: "layers",
    group: "Navigation",
  },
  {
    id: "profile",
    title: "User config",
    description: "Profile, preferences, and account",
    hint: "Jump to",
    href: "/demo/profile",
    icon: "user",
    keywords: ["settings", "account"],
    group: "Navigation",
  },
];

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

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex min-h-5 min-w-5 items-center justify-center rounded border border-border bg-surface-muted px-1 font-mono text-[10px] font-medium text-muted-foreground shadow-sm dark:border-border dark:bg-mck-900/80">
      {children}
    </kbd>
  );
}

export type MetaCommandPaletteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items?: CommandPaletteItem[];
  title?: string;
  placeholder?: string;
};

export function MetaCommandPalette({
  open,
  onOpenChange,
  items = defaultDemoItems,
  title = "Command palette",
  placeholder = "Search pages, actions, and more…",
}: MetaCommandPaletteProps) {
  const router = useRouter();
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((it) => {
      const blob = [
        it.title,
        it.description ?? "",
        ...(it.keywords ?? []),
        it.group ?? "",
        it.hint ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return blob.includes(q);
    });
  }, [items, query]);

  const grouped = useMemo(() => {
    const m = new Map<string, CommandPaletteItem[]>();
    for (const it of filtered) {
      const g = it.group ?? "Actions";
      if (!m.has(g)) m.set(g, []);
      m.get(g)!.push(it);
    }
    return Array.from(m.entries());
  }, [filtered]);

  const flatIndex = useMemo(() => {
    const flat: CommandPaletteItem[] = [];
    for (const [, groupItems] of grouped) {
      flat.push(...groupItems);
    }
    return flat;
  }, [grouped]);

  useEffect(() => {
    setActive(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const t = requestAnimationFrame(() => inputRef.current?.focus());
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(t);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const run = useCallback(
    (it: CommandPaletteItem) => {
      onOpenChange(false);
      if (it.onSelect) {
        it.onSelect();
        return;
      }
      if (it.href) router.push(it.href);
    },
    [onOpenChange, router],
  );

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onOpenChange(false);
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((i) => Math.min(i + 1, Math.max(0, flatIndex.length - 1)));
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((i) => Math.max(i - 1, 0));
        return;
      }
      if (e.key === "Enter" && flatIndex[active]) {
        e.preventDefault();
        run(flatIndex[active]);
      }
    },
    [active, flatIndex, onOpenChange, run],
  );

  useEffect(() => {
    if (!open || flatIndex.length === 0) return;
    const el = document.getElementById(`${id}-item-${active}`);
    el?.scrollIntoView({ block: "nearest" });
  }, [active, flatIndex.length, id, open]);

  if (!open || typeof document === "undefined") return null;

  let row = -1;
  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center px-4 pt-[8vh] sm:pt-[10vh]"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-zinc-950/40 backdrop-blur-sm dark:bg-black/70"
        aria-label="Close command palette"
        onClick={() => onOpenChange(false)}
      />
      {/* Tailkit 06: boxed panel, ring, elevated shadow */}
      <div
        className="relative z-[201] flex w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] ring-1 ring-black/5 dark:border-border-strong dark:bg-card dark:shadow-black/40 dark:ring-white/10"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        onKeyDown={onKeyDown}
      >
        <h2 id={`${id}-title`} className="sr-only">
          {title}
        </h2>

        {/* Search strip — muted well */}
        <div className="border-b border-border bg-surface-muted/60 px-4 py-3 dark:bg-mck-950/50">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-surface-elevated shadow-sm dark:border-mck-800 dark:bg-mck-900/60">
              <SearchIcon className="size-[1.125rem] text-muted-foreground" />
            </span>
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              className="min-w-0 flex-1 border-0 bg-transparent py-2 text-[15px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-0"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              aria-controls={`${id}-list`}
              aria-activedescendant={
                flatIndex[active] ? `${id}-item-${active}` : undefined
              }
            />
            <div className="hidden shrink-0 items-center gap-1 sm:flex">
              <Kbd>esc</Kbd>
            </div>
          </div>
        </div>

        <div
          id={`${id}-list`}
          ref={listRef}
          className="max-h-[min(55vh,380px)] overflow-y-auto overscroll-contain px-2 py-3"
          role="listbox"
          aria-label="Commands"
        >
          {flatIndex.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 px-6 py-14 text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-surface-muted text-muted-foreground dark:bg-mck-900/80">
                <SearchIcon className="size-6 opacity-50" />
              </span>
              <p className="text-sm font-medium text-foreground">No results</p>
              <p className="max-w-xs text-xs text-muted-foreground">
                Try a different search or check spelling. Shortcuts still work from the list when
                it&apos;s populated.
              </p>
            </div>
          ) : (
            grouped.map(([group, groupItems]) => (
              <div key={group} className="mb-4 last:mb-0">
                <div className="mb-1.5 px-3 pt-1">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {group}
                  </span>
                </div>
                <ul className="space-y-0.5">
                  {groupItems.map((it) => {
                    row += 1;
                    const idx = row;
                    const isActive = idx === active;
                    return (
                      <li key={it.id}>
                        <button
                          type="button"
                          id={`${id}-item-${idx}`}
                          role="option"
                          aria-selected={isActive}
                          className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-all duration-150 ${
                            isActive
                              ? "bg-accent/12 shadow-sm ring-1 ring-accent/25 dark:bg-accent/15 dark:ring-accent/30"
                              : "hover:bg-surface-muted/80 dark:hover:bg-mck-900/50"
                          }`}
                          onMouseEnter={() => setActive(idx)}
                          onClick={() => run(it)}
                        >
                          <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-surface-muted/80 dark:border-mck-800 dark:bg-mck-900/50">
                            {it.iconNode ?? <RowIcon id={it.icon} />}
                          </span>
                          <div className="min-w-0 flex-1 pt-0.5">
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                              <span className="text-sm font-semibold text-foreground">
                                {it.title}
                              </span>
                            </div>
                            {it.description ? (
                              <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                                {it.description}
                              </p>
                            ) : null}
                          </div>
                          <div className="flex shrink-0 items-center gap-2 pt-1">
                            {it.hint ? (
                              <span className="hidden text-[10px] font-medium uppercase tracking-wide text-muted-foreground sm:inline">
                                {it.hint}
                              </span>
                            ) : null}
                            <span className="text-muted-foreground/50" aria-hidden>
                              <svg className="size-4" fill="currentColor" viewBox="0 0 20 20">
                                <path
                                  fillRule="evenodd"
                                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            </span>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </div>

        {/* Footer — command hints (Tailkit boxed footer) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface-muted/40 px-4 py-2.5 dark:border-border dark:bg-mck-950/40">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Kbd>↑</Kbd>
              <Kbd>↓</Kbd>
              <span>Navigate</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Kbd>↵</Kbd>
              <span>Select</span>
            </span>
            <span className="inline-flex items-center gap-1.5 sm:hidden">
              <Kbd>esc</Kbd>
              <span>Close</span>
            </span>
          </div>
          <p className="text-[10px] text-muted-foreground/80">
            <span className="hidden sm:inline">⌘K · </span>Ctrl+K to open
          </p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
