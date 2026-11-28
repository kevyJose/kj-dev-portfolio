import { ArrowLeftIcon, ArrowUpRightIcon, LockIcon } from "lucide-react";
import Link from "next/link";
import { Tag } from "@/components/ui/Tag";
import { projects } from "@/content/projects";
import type { Project } from "@/types/content";
import { StatusBadge } from "./StatusBadge";

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="border-border border-t pt-8">
      <h2 className="text-accent font-mono text-xs tracking-widest uppercase">{title}</h2>
      {items.length === 1 ? (
        <p className="text-foreground/85 mt-4 leading-relaxed">{items[0]}</p>
      ) : (
        <ul className="text-foreground/85 mt-4 space-y-3 leading-relaxed">
          {items.map((item) => (
            <li key={item.slice(0, 32)} className="flex gap-3">
              <span className="text-accent mt-0.5" aria-hidden>
                ▹
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function CaseStudy({ project }: { project: Project }) {
  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="relative isolate">
      {/* Soft static glow so case studies share the hero's mood without the WebGL cost. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-16 -z-10 h-[420px]"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 20% 0%, var(--aurora-fallback-a), transparent 70%), radial-gradient(ellipse 50% 50% at 80% 10%, var(--aurora-fallback-b), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <Link
          href="/#projects"
          className="text-muted hover:text-foreground inline-flex items-center gap-1.5 text-sm transition-colors"
        >
          <ArrowLeftIcon className="size-4" aria-hidden />
          All projects
        </Link>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={project.status} />
            <span className="text-muted font-mono text-xs">{project.year}</span>
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {project.name}
          </h1>
          <p className="text-muted mt-3 text-lg text-pretty">{project.tagline}</p>

          <dl className="border-border bg-surface mt-8 grid gap-4 rounded-2xl border p-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted font-mono text-xs uppercase">Role</dt>
              <dd className="mt-1">{project.role}</dd>
            </div>
            <div>
              <dt className="text-muted font-mono text-xs uppercase">For</dt>
              <dd className="mt-1">{project.client}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-muted font-mono text-xs uppercase">Stack</dt>
              <dd className="mt-2">
                <ul className="flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <li key={item}>
                      <Tag>{item}</Tag>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>

          {project.links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-accent text-accent-foreground inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium transition hover:brightness-110"
                >
                  {link.label}
                  <ArrowUpRightIcon className="size-4" aria-hidden />
                </a>
              ))}
            </div>
          )}

          {project.note && (
            <p className="text-muted mt-6 flex items-start gap-2 text-sm">
              <LockIcon className="mt-0.5 size-4 shrink-0" aria-hidden />
              {project.note}
            </p>
          )}
        </header>

        <div className="mt-12 space-y-10">
          <Block title="The problem" items={project.problem} />
          <Block title="What I built" items={project.built} />
          <Block title="Where it's at" items={project.outcome} />
        </div>

        {next && next.slug !== project.slug && (
          <Link
            href={`/projects/${next.slug}`}
            className="group border-border bg-surface hover:border-accent/50 mt-16 flex items-center justify-between gap-4 rounded-2xl border p-5 transition-colors"
          >
            <span>
              <span className="text-muted block font-mono text-xs uppercase">Next project</span>
              <span className="mt-1 block font-semibold">{next.name}</span>
            </span>
            <ArrowUpRightIcon
              className="text-muted group-hover:text-accent size-5 transition-colors"
              aria-hidden
            />
          </Link>
        )}
      </div>
    </article>
  );
}
