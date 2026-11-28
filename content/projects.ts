import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "shamar",
    name: "Shamar",
    tagline: "B2B ordering platform for a New Zealand wholesale supplier",
    status: "in-build",
    year: "2026",
    role: "Sole developer, Forza Tech",
    client: "Shamar New Zealand Limited",
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
      "shadcn/ui",
      "Vitest",
      "Playwright",
      "GitHub Actions",
      "Vercel",
    ],
    summary:
      "A customer storefront and admin back office in one app, replacing orders taken by SMS, WhatsApp, email and phone and re-typed into Excel.",
    problem: [
      "Shamar supplies disposable and biodegradable consumerware to restaurants, cafés and grocery stores, wholesale only. Orders arrived on four different channels, usually as lists of supplier codes, and were re-typed by hand into a spreadsheet to make packing slips.",
      "There was no single record of what was ordered, what was actually sent, backorders or delivery status, and every weekly invoicing run meant piecing the week's dispatches back together.",
    ],
    built: [
      "Requirements gathered directly with the business owners and written up as an approved product spec, with a decision log and a 15-milestone build plan.",
      "One Next.js app with two surfaces: a mobile-first storefront where customers browse by category and product name (no codes to memorise), and an admin back office for orders, fulfilment, backorders, customers and the catalogue.",
      "Supabase Postgres with row-level security, so each business sees only its own sites, orders and favourites. Access rules are covered by boundary tests against a local database.",
      "Quality gates from day one: TypeScript strict, ESLint and Prettier, unit tests in CI on every push, and Playwright screenshots on phone and desktop in light and dark mode.",
    ],
    outcome: [
      'In active development. The goal for v1: every order placed in one app, no re-typing, a clear record from order to dispatch, and a ready-made weekly "to invoice" list.',
    ],
    links: [],
    note: "Client project. The code is private, so this page describes the work rather than linking to it.",
  },
  {
    slug: "kingdom-passport",
    name: "Kingdom Passport",
    tagline: "Storefront and checkout for a self-published book",
    status: "live",
    year: "2025",
    role: "Sole developer",
    client: "Author of Kingdom Passport",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Stripe",
      "Supabase",
      "React Query",
      "Framer Motion",
      "Vercel",
    ],
    summary:
      "A landing page, Stripe checkout and order back office for a book, with pricing and shipping by country and a self-serve refund flow.",
    problem: [
      "The author needed one place to present the book and sell it directly to readers in several countries, without running a full online shop platform.",
    ],
    built: [
      "An elegant, responsive landing page with a custom gold, maroon and ivory theme, scroll-driven animation and keyboard section navigation.",
      "Stripe Checkout with country-specific prices and shipping rates stored in Supabase, plus promo codes validated against Stripe.",
      "A Stripe webhook that creates and updates customers and orders as payments succeed, fail or are refunded.",
      "A protected admin dashboard for orders and refunds, a customer refund request flow, and a maintenance mode switch.",
    ],
    outcome: ["Live and taking orders."],
    links: [{ label: "Visit the live site", href: "https://kingdom-passport-3.vercel.app" }],
  },
  {
    slug: "investify",
    name: "Investify",
    tagline: "An always-on analyst for your share portfolio",
    status: "in-design",
    year: "2026",
    role: "Product owner and developer, Forza Tech",
    client: "Personal product",
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Claude API",
      "SEC EDGAR",
      "Web Push",
      "Resend",
      "Vercel",
    ],
    summary:
      "Watches every holding in a retail portfolio, from SEC filings and news to price and listing status, and stays quiet until something actually needs your attention.",
    problem: [
      "Retail investors with day jobs hold more companies than they can follow. Collapses almost always leave a public trail first: weeks under $1, delisting notices, dilutive share offerings, late filings, going-concern warnings.",
      "The problem is awareness, not access. Nothing surfaces those warnings in a way that fits a busy life, so the chance to act early passes.",
    ],
    built: [
      'Product requirements written, with design principles: silence means "all good", rank by severity times exposure, plain English with sources, and inform but never instruct.',
      "A deterministic signal engine designed first: rule-based detectors for SEC filing events (such as 8-K Item 3.01 deficiency notices and NT 10-K late filings) and price events, which are cheap, explainable and testable.",
      "An AI layer on top: Claude with structured outputs explains each event (what happened, why it matters, what usually happens next) and writes a weekly digest, always citing the original filing or article.",
      "An acceptance test defined up front: replay a real past collapse and prove the rules alone would have raised the alarm in time.",
    ],
    outcome: [
      "In design. The next milestone is a setup and data spike to confirm filing and news coverage before the portfolio import is built.",
    ],
    links: [],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
