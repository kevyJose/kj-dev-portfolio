export type SocialKind = "email" | "github" | "linkedin";

export type SocialLink = {
  kind: SocialKind;
  label: string;
  href: string;
  /** Short text shown next to the icon, e.g. "github.com/kevyJose". */
  display: string;
};

export type Profile = {
  name: string;
  headline: string;
  /** Short labels shown above the name in the hero. */
  tags: string[];
  location: string;
  pitch: string;
  about: string[];
  agenticFocus: string;
  /** "What I'm doing now" lines shown in the hero code card. */
  now: Array<{ key: string; value: string | string[] }>;
  email: string;
  links: SocialLink[];
  siteUrl: string;
};

export type Highlight = {
  label: string;
  text: string;
};

export type Role = {
  company: string;
  title: string;
  start: string;
  end: string;
  highlights: Highlight[];
};

export type ProjectStatus = "live" | "in-build" | "in-design";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  status: ProjectStatus;
  year: string;
  /** Kevin's role on the project, e.g. "Sole developer (Forza Tech)". */
  role: string;
  /** Who the project is for. */
  client: string;
  stack: string[];
  /** One or two sentences for the project card. */
  summary: string;
  problem: string[];
  built: string[];
  outcome: string[];
  links: ProjectLink[];
  /** Shown on the case study when code or details are private. */
  note?: string;
};

export type SkillGroup = {
  name: string;
  skills: string[];
};

export type Education = {
  degree: string;
  institution: string;
  start: string;
  end: string;
  coursework: string[];
};
