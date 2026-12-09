import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";

export function socialImage() {
  const palette: Record<string, string> = JSON.parse(process.env.SOCIAL_THEME ?? "{}");
  // ImageResponse accepts presentation through its server-side style API.
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", padding: 46, background: palette.background, color: palette.text }}>
      <div style={{ display: "flex", width: "100%", flexDirection: "column", justifyContent: "center", padding: 61, background: palette["background-secondary"], border: `1px solid ${palette["border-strong"]}` }}>
        <div style={{ fontSize: 30, color: palette["accent-primary"] }}>{portfolio.initials}</div>
        <div style={{ fontSize: 98, marginTop: 24, letterSpacing: -5 }}>{portfolio.name}</div>
        <div style={{ fontSize: 40, color: palette["accent-primary"] }}>{portfolio.role}</div>
        <div style={{ fontSize: 28, marginTop: 26, color: palette["text-secondary"] }}>{portfolio.disciplines.join("  /  ")}</div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
