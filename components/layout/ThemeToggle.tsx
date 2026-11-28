"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

/**
 * Both icons are always rendered and swapped with CSS, and the label is fixed,
 * so server and client markup match whatever theme is stored.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle colour theme"
      className="text-muted hover:text-foreground hover:bg-surface-2 inline-flex size-9 items-center justify-center rounded-full transition-colors"
    >
      <SunIcon className="hidden size-4 dark:block" aria-hidden />
      <MoonIcon className="block size-4 dark:hidden" aria-hidden />
    </button>
  );
}
