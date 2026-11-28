import { ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/types/content";
import { StatusBadge } from "./StatusBadge";

const MAX_TAGS = 5;

export function ProjectCard({ project }: { project: Project }) {
  const extraTags = project.stack.length - MAX_TAGS;
  return (
    <article className="group border-border bg-surface hover:border-accent/50 relative flex flex-col rounded-2xl border p-6 transition-colors">
      <div className="flex items-center justify-between gap-3">
        <StatusBadge status={project.status} />
        <span className="text-muted font-mono text-xs">{project.year}</span>
      </div>
      <h3 className="mt-5 text-xl font-semibold tracking-tight">
        <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
          {project.name}
        </Link>
      </h3>
      <p className="text-muted mt-1 text-sm">{project.tagline}</p>
      <p className="text-foreground/85 mt-4 flex-1 text-sm leading-relaxed">{project.summary}</p>
      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
        {project.stack.slice(0, MAX_TAGS).map((item) => (
          <li key={item}>
            <Tag>{item}</Tag>
          </li>
        ))}
        {extraTags > 0 && (
          <li>
            <Tag>+{extraTags}</Tag>
          </li>
        )}
      </ul>
      <span className="text-accent mt-6 inline-flex items-center gap-1 text-sm font-medium">
        Read case study
        <ArrowUpRightIcon
          className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden
        />
      </span>
    </article>
  );
}
