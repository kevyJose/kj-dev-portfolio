import type { ProjectStatus } from "@/types/content";
import { cn } from "@/lib/utils";

const statusStyles: Record<ProjectStatus, { label: string; dot: string; text: string }> = {
  live: { label: "Live", dot: "bg-emerald-500", text: "text-emerald-700 dark:text-emerald-300" },
  "in-build": { label: "In build", dot: "bg-accent", text: "text-accent" },
  "in-design": {
    label: "In design",
    dot: "bg-amber-500",
    text: "text-amber-700 dark:text-amber-300",
  },
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const style = statusStyles[status];
  return (
    <span
      className={cn(
        "border-border bg-surface inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs",
        style.text,
      )}
    >
      <span className={cn("size-1.5 rounded-full", style.dot)} aria-hidden />
      {style.label}
    </span>
  );
}
