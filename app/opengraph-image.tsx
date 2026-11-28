import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}, ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link preview card for LinkedIn, Slack, email etc. A static take on the hero:
// dark background, blue aurora glow, name and headline.
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "#06070c",
        backgroundImage:
          "radial-gradient(ellipse 70% 30% at 30% 40%, rgba(90,80,255,0.55), transparent 70%), radial-gradient(ellipse 60% 25% at 75% 62%, rgba(40,120,255,0.5), transparent 70%), radial-gradient(ellipse 50% 18% at 60% 85%, rgba(60,200,255,0.35), transparent 70%)",
        color: "#e8eaf3",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", fontSize: 28, color: "#9ba2bb", letterSpacing: 2 }}>
        kevinjose.io
      </div>
      <div style={{ display: "flex", fontSize: 104, fontWeight: 700, marginTop: 24 }}>
        {profile.name}
        <span style={{ color: "#5b86ff" }}>.</span>
      </div>
      <div style={{ display: "flex", fontSize: 40, marginTop: 16, color: "#c9cee0" }}>
        {`${profile.headline} · ${profile.tags.join(" · ")}`}
      </div>
      <div style={{ display: "flex", fontSize: 28, marginTop: 40, color: "#9ba2bb" }}>
        {profile.location}
      </div>
    </div>,
    size,
  );
}
