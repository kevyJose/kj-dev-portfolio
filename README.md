# kevinjose.io

My portfolio and live CV: experience, skills and case studies of what I've built, in one place.

**Live site:** [kevinjose.io](https://kevinjose.io)

## Stack

- **Next.js 16** (App Router, static generation) and **React 19**
- **TypeScript** in strict mode
- **Tailwind CSS v4**, with light and dark themes via `next-themes`
- A **hand-written WebGL shader** for the animated aurora in the hero (no animation library)
- Deployed on **Vercel**

## The aurora background

`components/background/` holds a small custom WebGL renderer. A fragment shader draws three drifting ribbons of light over a faint CSS grid. It:

- loads on the client only, over a static CSS glow, so the first paint is instant and there's a fallback without WebGL
- pauses when the hero is off screen (`IntersectionObserver`) or the tab is hidden
- renders a single still frame for visitors who prefer reduced motion
- caps the pixel ratio on small screens to save battery

## Content

All copy lives in typed files under `content/`, so updating the CV means editing data, not components:

| File                    | What it holds                                       |
| ----------------------- | --------------------------------------------------- |
| `content/profile.ts`    | Name, headline, about text, links                   |
| `content/experience.ts` | Roles and highlights                                |
| `content/projects.ts`   | Project cards and case studies (`/projects/[slug]`) |
| `content/skills.ts`     | Skill groups and strengths                          |
| `content/education.ts`  | Education                                           |

## Running locally

Requires Node 20.9 or later.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script                            | What it does                            |
| --------------------------------- | --------------------------------------- |
| `npm run build`                   | Production build (every page is static) |
| `npm run lint`                    | ESLint                                  |
| `npm run typecheck`               | Generates route types, then runs `tsc`  |
| `npm run format` / `format:check` | Prettier                                |

---

© Kevin Jose. All rights reserved. The code is public so you can see how it's built; please don't reuse the design or content.
