import type { ReactNode } from "react";

/**
 * Isometric 3D-style proof-strip icons (SVG depth + drop shadow).
 */

function IconFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-14 w-14 shrink-0 drop-shadow-[0_6px_16px_oklch(0.2_0.06_252_/_0.14)] transition-transform duration-500 ease-out group-hover:scale-[1.04] group-hover:drop-shadow-[0_10px_24px_oklch(0.55_0.14_232_/_0.2)] sm:h-16 sm:w-16 dark:drop-shadow-[0_6px_20px_oklch(0_0_0_/_0.35)] ${className}`}
      aria-hidden
    >
      {children}
    </svg>
  );
}

/** Stacked version planes */
export function ProofIconVersioned() {
  return (
    <IconFrame>
      <defs>
        <linearGradient id="pv-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-accent-muted)" />
          <stop offset="100%" stopColor="var(--color-accent)" />
        </linearGradient>
        <linearGradient id="pv-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-mck-600)" />
          <stop offset="100%" stopColor="var(--color-mck-900)" />
        </linearGradient>
        <linearGradient id="pv-lit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-accent-executive)" />
          <stop offset="100%" stopColor="var(--color-accent-strong)" />
        </linearGradient>
      </defs>
      <g opacity="0.98">
        <path d="M28 38 L44 46 L28 52 L12 46 Z" fill="url(#pv-side)" />
        <path d="M28 38 L44 30 L44 46 L28 52 Z" fill="url(#pv-side)" opacity="0.8" />
        <path d="M28 26 L44 34 L28 40 L12 34 Z" fill="url(#pv-side)" />
        <path d="M28 26 L44 18 L44 34 L28 40 Z" fill="url(#pv-side)" opacity="0.72" />
        <path d="M28 14 L44 22 L28 28 L12 22 Z" fill="url(#pv-top)" />
        <path d="M28 14 L44 6 L44 22 L28 28 Z" fill="url(#pv-lit)" opacity="0.92" />
      </g>
    </IconFrame>
  );
}

/** API slab + endpoint */
export function ProofIconApi() {
  return (
    <IconFrame>
      <defs>
        <linearGradient id="pa-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-accent-muted)" />
          <stop offset="100%" stopColor="var(--color-accent)" />
        </linearGradient>
        <linearGradient id="pa-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-mck-600)" />
          <stop offset="100%" stopColor="var(--color-mck-900)" />
        </linearGradient>
        <linearGradient id="pa-lit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-accent-executive)" />
          <stop offset="100%" stopColor="var(--color-accent-strong)" />
        </linearGradient>
      </defs>
      <g opacity="0.98">
        <path d="M8 40 L28 50 L48 38 L28 28 Z" fill="url(#pa-side)" />
        <path d="M48 38 L48 22 L28 28 Z" fill="url(#pa-side)" opacity="0.65" />
        <path d="M8 40 L8 24 L28 28 Z" fill="url(#pa-side)" opacity="0.5" />
        <path d="M8 24 L28 14 L48 22 L28 28 Z" fill="url(#pa-top)" />
        <circle cx="38" cy="18" r="7" fill="url(#pa-lit)" />
        <circle
          cx="38"
          cy="18"
          r="3.2"
          fill="var(--color-card)"
          className="dark:fill-mck-900"
        />
        <path
          d="M35.5 18h5 M38 15.5v5"
          stroke="var(--color-accent-strong)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>
    </IconFrame>
  );
}

/** Domain slice wedge */
export function ProofIconSlice() {
  return (
    <IconFrame>
      <defs>
        <linearGradient id="ps-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-accent-muted)" />
          <stop offset="100%" stopColor="var(--color-accent)" />
        </linearGradient>
        <linearGradient id="ps-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-mck-600)" />
          <stop offset="100%" stopColor="var(--color-mck-900)" />
        </linearGradient>
        <linearGradient id="ps-lit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-accent-executive)" />
          <stop offset="100%" stopColor="var(--color-accent-strong)" />
        </linearGradient>
      </defs>
      <g opacity="0.98">
        <ellipse cx="28" cy="44" rx="17" ry="5.5" fill="url(#ps-side)" opacity="0.45" />
        <path d="M28 44 L28 18 A17 17 0 0 1 43 31 Z" fill="url(#ps-top)" />
        <path
          d="M28 44 L28 18 A17 17 0 0 0 13 31 Z"
          fill="url(#ps-side)"
          opacity="0.55"
        />
        <path d="M28 18 L43 31 L28 37 Z" fill="url(#ps-lit)" opacity="0.88" />
        <path d="M28 18 L13 31 L28 37 Z" fill="url(#ps-side)" opacity="0.45" />
      </g>
    </IconFrame>
  );
}

/** CI pipeline cubes */
export function ProofIconCi() {
  return (
    <IconFrame>
      <defs>
        <linearGradient id="pc-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-accent-muted)" />
          <stop offset="100%" stopColor="var(--color-accent)" />
        </linearGradient>
        <linearGradient id="pc-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-mck-600)" />
          <stop offset="100%" stopColor="var(--color-mck-900)" />
        </linearGradient>
        <linearGradient id="pc-lit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-accent-executive)" />
          <stop offset="100%" stopColor="var(--color-accent-strong)" />
        </linearGradient>
      </defs>
      <g opacity="0.98">
        <path d="M6 36 L16 42 L16 52 L6 46 Z" fill="url(#pc-side)" />
        <path d="M16 42 L26 36 L26 46 L16 52 Z" fill="url(#pc-side)" opacity="0.62" />
        <path d="M6 36 L16 30 L26 36 L16 42 Z" fill="url(#pc-top)" />
        <path d="M22 36 L32 42 L32 52 L22 46 Z" fill="url(#pc-side)" />
        <path d="M32 42 L42 36 L42 46 L32 52 Z" fill="url(#pc-side)" opacity="0.62" />
        <path d="M22 36 L32 30 L42 36 L32 42 Z" fill="url(#pc-lit)" />
        <path d="M38 36 L48 42 L48 52 L38 46 Z" fill="url(#pc-side)" />
        <path d="M48 42 L52 39 L52 49 L48 52 Z" fill="url(#pc-side)" opacity="0.5" />
        <path d="M38 36 L48 30 L52 33 L48 39 Z" fill="url(#pc-top)" />
        <path
          d="M45 31 L47 34 L51 28"
          stroke="var(--color-accent-executive)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </IconFrame>
  );
}

const icons = [ProofIconVersioned, ProofIconApi, ProofIconSlice, ProofIconCi] as const;

export function ProofStripIcon({ index }: { index: number }) {
  const I = icons[Math.min(index, 3)] ?? ProofIconVersioned;
  return <I />;
}
