import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { education } from "@/content/education";
import { skillGroups } from "@/content/skills";

export function Skills() {
  return (
    <Section id="skills" eyebrow="04 · Skills & education" title="Tools I work with.">
      <div className="grid gap-5 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.name} className="border-border bg-surface rounded-2xl border p-6">
            <h3 className="text-sm font-semibold">{group.name}</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <li key={skill}>
                  <Tag>{skill}</Tag>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="mt-14 text-xl font-semibold tracking-tight">Education</h3>
      {education.map((item) => (
        <div key={item.degree} className="border-border bg-surface mt-5 rounded-2xl border p-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="font-semibold">
              {item.degree} <span className="text-muted font-normal">· {item.institution}</span>
            </p>
            <p className="text-muted shrink-0 font-mono text-xs">
              {item.start} – {item.end}
            </p>
          </div>
          <p className="text-muted mt-3 text-sm">
            <span className="text-foreground font-medium">Coursework:</span>{" "}
            {item.coursework.join(", ")}
          </p>
        </div>
      ))}
    </Section>
  );
}
