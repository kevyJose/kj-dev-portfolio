import type { Profile } from "@/types/content";

export const profile: Profile = {
  name: "Kevin Jose",
  headline: "Software Engineer",
  tags: ["AI-boosted builder", "Agentic AI"],
  location: "Brisbane, Australia",
  pitch:
    "I build useful products end to end, and use coding agents like Claude Code and Codex to take on more ambitious problems, faster.",
  about: [
    "I'm a software engineer and entrepreneurial builder focused on shipping useful products. I'm currently building a multi-vendor e-commerce platform from the ground up at a startup, and I'm happiest in high-ownership, innovative work.",
    "My background spans full-stack engineering, GIS, insurance, banking and e-commerce, with a BE (Hons) in Software Engineering from Victoria University of Wellington. Outside my day job I build software for clients through my own business, Forza Tech.",
  ],
  agenticFocus:
    "I've built with Claude Code since February 2026, across my day job and client projects, and with Codex since June 2026. I'm working toward an agent-first engineering workflow: using coding agents alongside conventional engineering practice to explore codebases, prototype ideas, implement changes and iterate quickly. The goal isn't just generating code. It's increasing the scope of problems one engineer can own end to end, while keeping engineering judgement, quality and product focus.",
  now: [
    { key: "building", value: "E-commerce @ Trilogy Care" },
    { key: "shipping", value: "Shamar B2B ordering" },
    { key: "designing", value: "Investify" },
    { key: "tools", value: ["Claude Code", "Codex"] },
    { key: "based", value: "Brisbane, AU" },
  ],
  email: "kevinjose579@gmail.com",
  links: [
    {
      kind: "email",
      label: "Email",
      href: "mailto:kevinjose579@gmail.com",
      display: "kevinjose579@gmail.com",
    },
    {
      kind: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/kevin-jose-450/",
      display: "in/kevin-jose-450",
    },
    {
      kind: "github",
      label: "GitHub",
      href: "https://github.com/kevyJose",
      display: "github.com/kevyJose",
    },
  ],
  siteUrl: "https://kevinjose.io",
};
