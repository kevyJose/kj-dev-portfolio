import type { ReactNode } from "react";

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="border-border bg-surface-2 text-muted inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-xs">
      {children}
    </span>
  );
}
