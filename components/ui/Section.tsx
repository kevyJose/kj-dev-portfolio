import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  /** Small mono label above the title, e.g. "01". */
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, children, className }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("py-20 sm:py-24", className)}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="text-accent font-mono text-xs tracking-widest uppercase">{eyebrow}</p>
        <h2
          id={headingId}
          className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
        >
          {title}
        </h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
