import { ArrowUpRightIcon } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { profile } from "@/content/profile";

export function Contact() {
  return (
    <Section id="contact" eyebrow="05 · Contact" title="Let's talk.">
      <p className="text-foreground/85 max-w-2xl text-base leading-relaxed sm:text-lg">
        Hiring for a role where one engineer can own a lot, or have a product idea you want built?
        Get in touch.
      </p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-3">
        {profile.links.map((link) => (
          <li key={link.kind}>
            <a
              href={link.href}
              {...(link.kind === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className="group border-border bg-surface hover:border-accent/50 flex items-center gap-3 rounded-2xl border p-4 transition-colors"
            >
              <span className="bg-accent-soft text-accent inline-flex size-10 shrink-0 items-center justify-center rounded-xl">
                <SocialIcon kind={link.kind} className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">{link.label}</span>
                <span className="text-muted block truncate text-xs">{link.display}</span>
              </span>
              <ArrowUpRightIcon
                className="text-muted group-hover:text-accent size-4 shrink-0 transition-colors"
                aria-hidden
              />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
