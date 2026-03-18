import { AfendaMark } from "@/components/afenda-mark";

const BRAND = "#14b8a6";

const sizes = {
  sm: {
    mark: 22,
    afenda: "text-[0.7rem] sm:text-[0.75rem]",
    meta: "text-[0.65rem] sm:text-[0.7rem]",
  },
  default: {
    mark: 30,
    afenda: "text-[0.85rem] sm:text-[0.95rem]",
    meta: "text-[0.8rem] sm:text-[0.875rem]",
  },
} as const;

/** AFENDA mark + wordmark + Metadata (product lockup). */
export function AfendaMetadataLockup({
  size = "default",
  className = "",
}: {
  size?: keyof typeof sizes;
  className?: string;
}) {
  const s = sizes[size];
  return (
    <span
      className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}
      role="img"
      aria-label="AFENDA Metadata"
    >
      <AfendaMark size={s.mark} title="" className="shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-semibold tracking-[0.14em] ${s.afenda}`}
          style={{ color: BRAND }}
        >
          AFENDA
        </span>
        <span
          className={`mt-1 font-semibold tracking-[0.12em] text-foreground ${s.meta}`}
        >
          Metadata
        </span>
      </span>
    </span>
  );
}
