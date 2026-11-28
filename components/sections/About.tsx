import { Section } from "@/components/ui/Section";
import { profile } from "@/content/profile";
import { strengths } from "@/content/skills";

function Label({ children, className }: { children: string; className?: string }) {
  return (
    <h3 className={`text-accent font-mono text-xs tracking-widest uppercase ${className ?? ""}`}>
      {children}
    </h3>
  );
}

export function About() {
  return (
    <Section id="about" eyebrow="01 · About" title="Engineer, builder, owner.">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        {/* Top padding matches the card's border + padding, so both labels sit on one line. */}
        <div className="lg:pt-[25px]">
          <Label>Background</Label>
          <div className="text-foreground/85 mt-3 space-y-5 text-base leading-relaxed sm:text-lg">
            {profile.about.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <Label className="mt-10">Strengths</Label>
          <ul className="text-foreground/85 mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
            {strengths.map((strength) => (
              <li key={strength} className="flex gap-2">
                <span className="text-accent" aria-hidden>
                  ▹
                </span>
                {strength}
              </li>
            ))}
          </ul>
        </div>

        <aside className="border-border bg-surface self-start rounded-2xl border p-6">
          <Label>Agentic development</Label>
          <p className="text-foreground/85 mt-3 text-sm leading-relaxed">{profile.agenticFocus}</p>
        </aside>
      </div>
    </Section>
  );
}
