import { ArrowRightIcon, MapPinIcon } from "lucide-react";
import Link from "next/link";
import { HeroBackground } from "@/components/background/HeroBackground";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { profile } from "@/content/profile";

function NowCard() {
  return (
    <div className="border-border/70 bg-surface/60 w-full max-w-sm rounded-2xl border font-mono text-[13px] leading-relaxed shadow-2xl shadow-black/20 backdrop-blur-md">
      <div className="border-border/70 flex items-center gap-1.5 border-b px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="size-2.5 rounded-full bg-[#28c840]/80" />
        <span className="text-muted ml-2 text-xs">now.ts</span>
      </div>
      <pre className="overflow-x-auto px-4 py-4">
        <code>
          <span className="text-accent">export const</span> now = {"{\n"}
          {profile.now.map(({ key, value }) => (
            <span key={key}>
              {"  "}
              <span className="text-foreground">{key}</span>
              <span className="text-muted">: </span>
              {Array.isArray(value) ? (
                <>
                  <span className="text-muted">[</span>
                  {value.map((item, index) => (
                    <span key={item}>
                      <span className="text-sky-600 dark:text-sky-300">&quot;{item}&quot;</span>
                      {index < value.length - 1 && <span className="text-muted">, </span>}
                    </span>
                  ))}
                  <span className="text-muted">]</span>
                </>
              ) : (
                <span className="text-sky-600 dark:text-sky-300">&quot;{value}&quot;</span>
              )}
              <span className="text-muted">,</span>
              {"\n"}
            </span>
          ))}
          {"};"}
        </code>
      </pre>
    </div>
  );
}

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate -mt-16 flex min-h-[100svh] items-center pt-16"
    >
      <HeroBackground />
      <div className="mx-auto grid w-full max-w-5xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <ul className="flex flex-wrap gap-2">
            {[profile.headline, ...profile.tags].map((tag) => (
              <li
                key={tag}
                className="border-border/80 bg-surface/50 text-muted rounded-full border px-3 py-1 font-mono text-xs backdrop-blur-sm"
              >
                {tag}
              </li>
            ))}
          </ul>

          <h1
            id="hero-heading"
            className="mt-6 text-5xl font-semibold tracking-tight text-balance sm:text-7xl"
          >
            {profile.name}
            <span className="text-accent">.</span>
          </h1>

          <p className="text-foreground/90 mt-6 max-w-xl text-lg text-pretty sm:text-xl">
            {profile.pitch}
          </p>

          <p className="text-muted mt-4 flex items-center gap-1.5 text-sm">
            <MapPinIcon className="size-4" aria-hidden />
            {profile.location}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/#projects"
              className="bg-accent text-accent-foreground inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition hover:brightness-110"
            >
              View projects
              <ArrowRightIcon className="size-4" aria-hidden />
            </Link>
            <Link
              href="/#contact"
              className="border-border bg-surface/60 hover:bg-surface-2 inline-flex items-center rounded-full border px-5 py-2.5 text-sm font-medium backdrop-blur-sm transition-colors"
            >
              Get in touch
            </Link>
            <div className="ml-1 flex items-center gap-1">
              {profile.links
                .filter((link) => link.kind !== "email")
                .map((link) => (
                  <a
                    key={link.kind}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="text-muted hover:text-foreground hover:bg-surface-2 inline-flex size-10 items-center justify-center rounded-full transition-colors"
                  >
                    <SocialIcon kind={link.kind} className="size-5" />
                  </a>
                ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <NowCard />
        </div>
      </div>
    </section>
  );
}
