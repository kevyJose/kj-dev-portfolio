import { profile } from "@/content/profile";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Footer() {
  return (
    <footer className="border-border border-t">
      <div className="text-muted mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm sm:flex-row sm:px-6">
        <p>© {profile.name}. Built with Next.js and a hand-written WebGL shader.</p>
        <ul className="flex items-center gap-1">
          {profile.links.map((link) => (
            <li key={link.kind}>
              <a
                href={link.href}
                aria-label={link.label}
                className="hover:text-foreground hover:bg-surface-2 inline-flex size-9 items-center justify-center rounded-full transition-colors"
                {...(link.kind === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              >
                <SocialIcon kind={link.kind} className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
