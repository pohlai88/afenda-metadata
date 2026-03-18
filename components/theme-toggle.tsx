"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) {
    return (
      <span className="type-caption inline-block min-w-[5.5rem] opacity-0" aria-hidden>
        Light
      </span>
    );
  }
  const isDark = resolvedTheme === "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="type-caption rounded-md border border-border px-3 py-1.5 text-muted-foreground transition-colors hover:bg-surface-muted"
    >
      {isDark ? "Light mode" : "Dark mode"}
    </button>
  );
}
