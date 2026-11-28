import { Section } from "@/components/ui/Section";
import { profile } from "@/content/profile";
import { strengths } from "@/content/skills";

export function About() {
  return (
    <Section id="about" eyebrow="01 · About" title="Engineer, builder, owner.">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="text-foreground/85 space-y-5 text-base leading-relaxed sm:text-lg">
          {profile.about.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
        <aside className="border-border bg-surface rounded-2xl border p-6">
          <h3 className="text-accent font-mono text-xs tracking-widest uppercase">
            Agentic development
          </h3>
          <p className="text-foreground/85 mt-3 text-sm leading-relaxed">{profile.agenticFocus}</p>
          <h3 className="text-accent mt-6 font-mono text-xs tracking-widest uppercase">
            Strengths
          </h3>
          <ul className="text-foreground/85 mt-3 grid gap-1.5 text-sm">
            {strengths.map((strength) => (
              <li key={strength} className="flex gap-2">
                <span className="text-accent" aria-hidden>
                  ▹
                </span>
                {strength}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}
