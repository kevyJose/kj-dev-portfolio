"use client";

import dynamic from "next/dynamic";
import { GridOverlay } from "./GridOverlay";

// WebGL needs the browser, so the aurora is loaded on the client only.
const AuroraBackground = dynamic(
  () => import("./AuroraBackground").then((mod) => mod.AuroraBackground),
  { ssr: false },
);

/**
 * Layers, bottom to top: a static CSS glow (instant first paint, and the
 * fallback when WebGL is unavailable), the WebGL aurora, then the grid.
 */
export function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 35% at 30% 45%, var(--aurora-fallback-a), transparent 70%), radial-gradient(ellipse 60% 30% at 75% 55%, var(--aurora-fallback-b), transparent 70%)",
        }}
      />
      <AuroraBackground />
      <GridOverlay />
      {/* Blend the bottom edge into the page. */}
      <div className="from-background absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t to-transparent" />
    </div>
  );
}
