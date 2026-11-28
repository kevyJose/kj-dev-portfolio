import { Section } from "@/components/ui/Section";
import { experience } from "@/content/experience";

export function Experience() {
  return (
    <Section id="experience" eyebrow="03 · Experience" title="Where I've worked.">
      <ol className="border-border relative space-y-10 border-l pl-6 sm:pl-8">
        {experience.map((role) => (
          <li key={`${role.company}-${role.start}`} className="relative">
            <span
              className="border-background bg-accent absolute top-1.5 -left-[31px] size-3 rounded-full border-2 sm:-left-[39px]"
              aria-hidden
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold tracking-tight">
                {role.title} <span className="text-muted font-normal">· {role.company}</span>
              </h3>
              <p className="text-muted shrink-0 font-mono text-xs">
                {role.start} – {role.end}
              </p>
            </div>
            <ul className="text-foreground/85 mt-3 space-y-2 text-sm leading-relaxed">
              {role.highlights.map((highlight) => (
                <li key={highlight.label}>
                  <span className="text-foreground font-medium">{highlight.label}:</span>{" "}
                  {highlight.text}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
