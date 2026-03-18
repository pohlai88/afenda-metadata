/**
 * AFENDA brand mark — 3-dot audit mark (NexusCanon spec).
 * Teal geometry; use AfendaLogo for full lockup.
 */
const BRAND = "#14b8a6";

export function AfendaMark({
  size = 24,
  className,
  title = "AFENDA",
}: {
  size?: number;
  className?: string;
  title?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : "presentation"}
    >
      {title ? <title>{title}</title> : null}
      <circle cx="5" cy="12" r="2" fill={BRAND} />
      <circle cx="12" cy="12" r="2" fill={BRAND} />
      <circle cx="19" cy="12" r="2.5" fill="none" stroke={BRAND} strokeWidth="1.5" />
    </svg>
  );
}

export function AfendaLogo({
  markSize = 32,
  className = "",
  wordmarkClassName,
}: {
  markSize?: number;
  className?: string;
  wordmarkClassName?: string;
}) {
  const word =
    wordmarkClassName ??
    "select-none font-semibold tracking-[0.1em] text-[1.125rem] sm:text-[1.25rem]";
  return (
    <span
      className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}
      role="img"
      aria-label="AFENDA"
    >
      <AfendaMark size={markSize} title="" className="shrink-0" />
      <span className={word} style={{ color: BRAND }}>
        AFENDA
      </span>
    </span>
  );
}
