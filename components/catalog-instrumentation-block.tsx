function CatalogIconEntities({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <circle cx="20" cy="12" r="4" className="fill-accent" opacity="0.9" />
      <circle
        cx="10"
        cy="28"
        r="3.5"
        className="fill-accent-executive"
        opacity="0.85"
      />
      <circle cx="30" cy="28" r="3.5" className="fill-accent-strong" opacity="0.85" />
      <path
        d="M20 16v6M20 22l-8 4M20 22l8 4"
        className="stroke-border-strong"
        strokeWidth="1.2"
        fill="none"
        opacity="0.6"
      />
    </svg>
  );
}

function CatalogIconGlossary({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <path
        d="M12 8h14a2 2 0 012 2v20l-4-2-4 2-4-2-4 2V10a2 2 0 012-2z"
        className="fill-none stroke-accent"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M16 14h8M16 18h6"
        className="stroke-muted-foreground"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CatalogIconKits({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect
        x="8"
        y="10"
        width="10"
        height="10"
        rx="1.5"
        className="fill-accent/25 stroke-accent"
        strokeWidth="1.2"
      />
      <rect
        x="22"
        y="10"
        width="10"
        height="10"
        rx="1.5"
        className="fill-accent-executive/20 stroke-accent-executive"
        strokeWidth="1.2"
      />
      <rect
        x="15"
        y="22"
        width="10"
        height="10"
        rx="1.5"
        className="fill-accent-strong/25 stroke-accent-strong"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function CatalogIconSlices({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <ellipse
        cx="20"
        cy="30"
        rx="14"
        ry="5"
        className="fill-mck-700/25 dark:fill-mck-400/15"
      />
      <path
        d="M20 12v18M20 12 A14 14 0 0 1 32 24 Z"
        className="fill-accent/35 stroke-accent"
        strokeWidth="1.2"
      />
      <path
        d="M20 12 A14 14 0 0 0 8 24 L20 30 Z"
        className="fill-accent-strong/25 stroke-accent-strong/80"
        strokeWidth="1"
      />
    </svg>
  );
}

const catalogItems = [
  {
    title: "Canonical entities and attributes",
    blurb:
      "Single names for things that appear across apps—aligned to how engineers model them.",
    icon: CatalogIconEntities,
  },
  {
    title: "Business glossary with ownership",
    blurb:
      'Terms, definitions, and stewards—so "revenue" means the same thing in every slice.',
    icon: CatalogIconGlossary,
  },
  {
    title: "Field kits and validation contracts",
    blurb:
      "Reusable field shapes and rules—generate types and lints from the same source.",
    icon: CatalogIconKits,
  },
  {
    title: "Domain slices and release channels",
    blurb:
      "Context-specific views of the graph—ship catalog changes on the same cadence as code.",
    icon: CatalogIconSlices,
  },
];

function InstrumentationTerminal() {
  return (
    <div className="max-w-full overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-elev-3)] transition-shadow duration-300 hover:shadow-[var(--shadow-elev-4)] lg:[transform:perspective(1200px)_rotateY(-2deg)] dark:border-border dark:shadow-[0_24px_48px_oklch(0_0_0_/_0.35)]">
      <div className="flex items-center gap-2 border-b border-border bg-surface-muted/80 px-4 py-3 dark:bg-mck-900/80">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
        </span>
        <span className="ms-2 font-mono text-[11px] tracking-wide text-muted-foreground">
          catalog.snapshot.json
        </span>
        <span className="ms-auto rounded bg-surface-muted px-2 py-0.5 font-mono text-[10px] text-accent-executive dark:bg-mck-950">
          GET
        </span>
      </div>
      <div className="bg-[oklch(0.12_0.04_252)] px-4 py-5 text-[11px] leading-relaxed sm:px-5 sm:py-6 sm:text-xs">
        <div className="mb-6 border-b border-white/10 pb-4 font-mono">
          <p>
            <span className="text-emerald-400/95">GET</span>{" "}
            <span className="text-sky-300/95">/api/catalog/snapshot</span>
          </p>
          <p className="mt-1.5 text-white/45">
            Accept: <span className="text-amber-200/80">application/json</span>
          </p>
        </div>
        <p className="mb-3 font-mono text-emerald-400/90">200 OK</p>
        <pre className="overflow-x-auto font-mono text-[11px] sm:text-xs">
          <code className="text-white/90">
            {"{"}
            {"\n"}
            {"  "}
            <span className="text-violet-300">&quot;version&quot;</span>
            <span className="text-white/50">: </span>
            <span className="text-amber-200/90">&quot;2025.03.18.1&quot;</span>
            <span className="text-white/50">,</span>
            {"\n"}
            {"  "}
            <span className="text-violet-300">&quot;entities&quot;</span>
            <span className="text-white/50">: </span>
            <span className="text-cyan-300/80">[ … ]</span>
            <span className="text-white/50">,</span>
            {"\n"}
            {"  "}
            <span className="text-violet-300">&quot;slices&quot;</span>
            <span className="text-white/50">: </span>
            <span className="text-cyan-300/80">[ … ]</span>
            <span className="text-white/50">,</span>
            {"\n"}
            {"  "}
            <span className="text-violet-300">&quot;glossary&quot;</span>
            <span className="text-white/50">: </span>
            <span className="text-cyan-300/80">{"{ … }"}</span>
            {"\n"}
            {"}"}
          </code>
        </pre>
      </div>
    </div>
  );
}

export function CatalogInstrumentationBlock() {
  return (
    <section
      id="catalog"
      className="scroll-mt-24 border-t border-border/70 pt-14 lg:pt-16"
    >
      <div className="landing-container pb-16 lg:pb-20">
        <div className="landing-section-head">
          <p className="landing-kicker mb-3">Catalog · Instrumentation</p>
          <h2 className="landing-h2">What ships—and how your tools plug in</h2>
        </div>

        <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12 xl:gap-14">
          <div className="relative min-w-0 overflow-x-clip">
            <div
              className="pointer-events-none absolute -start-3 top-0 hidden h-full w-px bg-gradient-to-b from-accent via-border to-accent-executive/50 lg:block"
              aria-hidden
            />
            <ul className="space-y-0 lg:ps-6">
              {catalogItems.map((item, i) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="group relative border-b border-border py-8 first:pt-0 last:border-b-0 last:pb-0 lg:py-9"
                  >
                    <div className="flex gap-5 sm:gap-6">
                      <div className="relative shrink-0">
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-border bg-card shadow-sm transition-[transform,box-shadow] duration-300 group-hover:-translate-y-0.5 group-hover:shadow-md dark:bg-mck-900/40 sm:h-16 sm:w-16">
                          <Icon className="h-9 w-9 sm:h-10 sm:w-10" />
                        </div>
                        {i < catalogItems.length - 1 && (
                          <div
                            className="absolute start-1/2 top-full z-0 hidden h-8 w-px -translate-x-1/2 bg-gradient-to-b from-border to-transparent lg:block"
                            aria-hidden
                          />
                        )}
                      </div>
                      <div className="min-w-0 pt-0.5">
                        <h3 className="font-editorial text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                          {item.title}
                        </h3>
                        <p className="landing-prose-muted mt-2 max-w-prose">
                          {item.blurb}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div
            id="instrumentation"
            className="scroll-mt-24 min-w-0 overflow-x-clip lg:pt-2"
          >
            <div className="lg:sticky lg:top-28">
              <p className="landing-kicker mb-3">Instrumentation</p>
              <h3 className="landing-h2 text-[clamp(1.25rem,1.1rem+0.6vw,1.65rem)]">
                One contract. Every consumer.
              </h3>
              <p className="landing-prose mt-5 max-w-prose">
                Snapshot the full graph. Diff versions in CI. Generate types and lint
                rules from the same JSON the studio edits—no parallel specs.
              </p>
              <div className="mt-8 lg:mt-10">
                <InstrumentationTerminal />
              </div>
              <p className="mt-5 text-center font-mono text-[10px] tracking-wider text-muted-foreground sm:text-[11px]">
                Stable path · Versioned payloads · Same shape in dev and prod
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
