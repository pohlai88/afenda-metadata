import Link from "next/link";
import { AfendaMetadataLockup } from "@/components/afenda-metadata-mark";
import { CatalogInstrumentationBlock } from "@/components/catalog-instrumentation-block";
import { ProofStripIcon } from "@/components/proof-strip-icons";
import { ThemeToggle } from "@/components/theme-toggle";

const YEAR = new Date().getFullYear();

const nav = [
  { href: "#catalog", label: "Catalog" },
  { href: "#instrumentation", label: "Instrumentation" },
  { href: "#model", label: "Operating model" },
] as const;

const proofRows = [
  { n: "01", t: "Versioned", d: "Every edit recorded" },
  { n: "02", t: "API-first", d: "Stable JSON surface" },
  { n: "03", t: "Slice-aware", d: "Context by domain" },
  { n: "04", t: "CI-ready", d: "Diff & gate in pipeline" },
] as const;

const modelCols = [
  {
    r: "I",
    h: "NexusCanon",
    b: "The mandate: accountable software for regulated, data-intensive operations—delivered as a coherent platform, not fragmented tools.",
  },
  {
    r: "II",
    h: "AFENDA",
    b: "The execution layer: typed domains, auditable workflows, and governance embedded in application architecture.",
  },
  {
    r: "III",
    h: "Metadata",
    b: "The catalog: definitions consumers trust, engineers enforce, and pipelines validate—under explicit version control.",
  },
] as const;

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground antialiased">
      <header className="landing-header flex flex-col">
        <div className="landing-header-accent" aria-hidden />
        <div className="landing-container flex min-w-0 shrink-0 items-center justify-between gap-4 py-4 sm:gap-6 lg:py-5">
          <div className="flex min-w-0 flex-1 items-center gap-4 sm:gap-6 lg:gap-8">
            <Link href="/" className="group shrink-0">
              <AfendaMetadataLockup size="sm" />
            </Link>
            <div className="hidden h-4 w-px bg-border md:block" aria-hidden />
            <p className="landing-prose-muted hidden max-w-[14rem] text-[11px] leading-snug tracking-wide md:block">
              <span className="font-semibold text-foreground">NexusCanon</span>
              <br />
              Enterprise metadata spine
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-x-2 gap-y-2 sm:gap-x-4">
            <nav
              className="flex flex-wrap items-center gap-1 sm:gap-2"
              aria-label="Primary"
            >
              {nav.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="px-2 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground/55 transition-colors hover:text-foreground sm:px-3"
                >
                  {label}
                </Link>
              ))}
            </nav>
            <div className="flex shrink-0 items-center gap-3 border-s border-border ps-3 sm:ps-5">
              <ThemeToggle />
              <Link
                href="#catalog"
                className="border border-border bg-primary px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary-foreground transition-colors hover:bg-mck-800 dark:border-transparent dark:hover:bg-mck-200 dark:hover:text-mck-950 sm:px-4"
              >
                Enter
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="min-w-0 flex-1 overflow-x-clip">
        <main className="flex min-w-0 flex-col">
          {/* Narrative + proof — same background as page */}
          <section id="get-started" className="scroll-mt-20">
            <div className="landing-container relative pt-12 pb-10 lg:pt-16 lg:pb-14">
              <div
                className="pointer-events-none absolute end-0 top-20 hidden text-accent opacity-[0.1] lg:block lg:pe-4 xl:opacity-[0.12]"
                aria-hidden
              >
                <svg width="160" height="88" viewBox="0 0 180 100" fill="none">
                  <path
                    d="M0 82 L36 74 L72 78 L108 52 L144 60 L180 38"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div className="relative grid min-w-0 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,38%)] lg:gap-x-10 xl:gap-x-14">
                <div className="relative z-[1] min-w-0 lg:min-w-0 lg:pe-2">
                  <p className="landing-kicker mb-6">NexusCanon · AFENDA platform</p>
                  <h1 className="landing-display mb-8 max-w-[15ch] text-foreground lg:mb-10">
                    Metadata at the speed of delivery.
                  </h1>
                  <div className="landing-rule mb-8 lg:mb-10" />
                  <p className="max-w-xl font-serif text-xl font-normal leading-snug tracking-tight text-foreground sm:text-2xl">
                    One catalog. Every application. Versioned, queryable, and bound to
                    what ships.
                  </p>
                </div>

                <div className="flex min-w-0 flex-col justify-between border-border lg:border-s lg:ps-6 lg:pt-0 xl:ps-10">
                  <div className="space-y-6 lg:space-y-7">
                    <p className="landing-prose">
                      AFENDA Metadata is the governance layer for the AFENDA suite:
                      glossaries, entities, field kits, and slices—authored where
                      operators work, frozen on commit, and surfaced to IDEs and CI
                      through a single JSON contract. No parallel spreadsheets. No
                      documentation drift.
                    </p>
                    <p className="landing-prose-muted">
                      Built for organizations where metadata is operational
                      infrastructure—not an afterthought.
                    </p>
                  </div>
                  <div className="mt-10 flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6 lg:mt-12 lg:pt-10">
                    <Link
                      href="/auth/sign-in"
                      className="inline-flex w-fit items-center gap-2 border-b-2 border-foreground pb-1 text-sm font-semibold tracking-wide text-foreground transition-colors hover:border-accent hover:text-accent-strong"
                    >
                      Open Studio
                      <span aria-hidden className="text-accent-executive">
                        →
                      </span>
                    </Link>
                    <Link
                      href="#instrumentation"
                      className="text-sm font-medium text-accent-executive underline decoration-accent-executive/35 underline-offset-4 transition-colors hover:text-accent"
                    >
                      Technical overview
                    </Link>
                    <Link
                      href="/api/catalog/snapshot"
                      className="text-sm font-medium text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
                    >
                      Catalog JSON
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="landing-container border-t border-border py-12 lg:py-16">
              <div className="mb-8 lg:mb-10">
                <p className="landing-kicker mb-2">Proof</p>
                <p className="landing-prose-muted max-w-md text-sm">
                  How the catalog behaves in production workflows—not a feature matrix.
                </p>
              </div>
              <div className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-10 md:grid-cols-4 md:gap-x-6">
                {proofRows.map((row, i) => (
                  <div
                    key={row.n}
                    className="group text-start"
                    style={{ perspective: "260px" }}
                  >
                    <div className="mb-4 flex min-h-[4rem] items-center sm:min-h-[4.5rem]">
                      <div
                        className="origin-bottom transition-transform duration-500 ease-out group-hover:[transform:rotateX(5deg)_rotateY(-8deg)]"
                        style={{ transformStyle: "preserve-3d" }}
                      >
                        <ProofStripIcon index={i} />
                      </div>
                    </div>
                    <p className="landing-kicker mb-0 text-[10px] tracking-[0.18em]">
                      {row.n}
                    </p>
                    <p className="mt-2 font-editorial text-lg font-semibold leading-tight tracking-tight text-foreground">
                      {row.t}
                    </p>
                    <p className="landing-prose-muted mt-1.5 text-sm leading-snug">
                      {row.d}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* One continuous “depth” band: model → catalog */}
          <div className="min-w-0 border-t border-border bg-surface-muted/45 dark:bg-[oklch(0.13_0.041_252_/_0.42)]">
            <section id="model" className="scroll-mt-24">
              <div className="landing-container py-14 lg:py-16">
                <div className="landing-section-head">
                  <p className="landing-kicker mb-3">Operating model</p>
                  <h2 className="landing-h2">Three planes. One spine.</h2>
                </div>
                <div className="grid min-w-0 gap-0 md:grid-cols-3">
                  {modelCols.map((col, i) => (
                    <div
                      key={col.r}
                      className={`min-w-0 border-t border-border py-8 md:border-s md:border-t-0 md:px-4 md:py-5 lg:px-6 xl:px-8 ${i === 0 ? "md:border-s-0 md:ps-0" : ""}`}
                    >
                      <span className="font-serif text-4xl font-light leading-none text-foreground/12 dark:text-foreground/18 lg:text-5xl">
                        {col.r}
                      </span>
                      <h3 className="mt-5 font-editorial text-lg font-semibold tracking-tight lg:text-xl">
                        {col.h}
                      </h3>
                      <p className="landing-prose-muted mt-3">{col.b}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <CatalogInstrumentationBlock />
          </div>

          <section className="border-t border-border bg-primary py-14 text-primary-foreground lg:py-16">
            <div className="landing-container text-center">
              <p className="mx-auto max-w-lg font-serif text-xl font-normal italic leading-relaxed opacity-[0.94] sm:text-2xl">
                &ldquo;If it isn&apos;t in the catalog, it isn&apos;t in scope.&rdquo;
              </p>
              <p className="landing-kicker mt-6 text-[10px] tracking-[0.2em] text-primary-foreground/70">
                Working principle · AFENDA Metadata
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <Link
                  href="/auth/sign-in"
                  className="rounded-md bg-[var(--color-surface-elevated)] px-6 py-2.5 text-sm font-semibold text-primary transition-opacity hover:opacity-95 dark:bg-white dark:text-mck-950"
                >
                  Open Metadata Studio
                </Link>
                <Link
                  href="/api/catalog/snapshot"
                  className="text-sm font-medium underline decoration-primary-foreground/35 underline-offset-[0.2em] hover:decoration-primary-foreground"
                >
                  Download snapshot
                </Link>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-border bg-background py-10 dark:bg-mck-950/30 lg:py-12">
          <div className="landing-container flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <AfendaMetadataLockup size="default" />
            <div className="flex flex-col gap-3 text-start lg:text-end">
              <p className="text-xs leading-relaxed text-muted-foreground">
                © {YEAR} NexusCanon. AFENDA Metadata is a component of the AFENDA
                platform.
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.14em]">
                <Link href="/" className="text-foreground hover:text-accent">
                  Home
                </Link>
                <a
                  href="#model"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Model
                </a>
                <a
                  href="#instrumentation"
                  className="text-muted-foreground hover:text-foreground"
                >
                  API
                </a>
                <Link
                  href="/api/catalog/version"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Version
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
