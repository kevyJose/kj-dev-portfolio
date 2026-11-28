import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start px-4 py-32 sm:px-6">
      <p className="text-accent font-mono text-sm">404</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">This page doesn&apos;t exist.</h1>
      <p className="text-muted mt-4">The link may be out of date, or the page has moved.</p>
      <Link
        href="/"
        className="bg-accent text-accent-foreground mt-8 inline-flex rounded-full px-5 py-2.5 text-sm font-medium transition hover:brightness-110"
      >
        Back to home
      </Link>
    </div>
  );
}
