import { MailIcon } from "lucide-react";
import type { SocialKind } from "@/types/content";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function SocialIcon({ kind, className }: { kind: SocialKind; className?: string }) {
  if (kind === "github") return <GitHubIcon className={className} />;
  if (kind === "linkedin") return <LinkedInIcon className={className} />;
  return <MailIcon className={className} aria-hidden />;
}
