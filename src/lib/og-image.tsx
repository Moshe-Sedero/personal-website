import { ImageResponse } from "next/og"
import { profile, heroStats } from "@/data/profile"

export const ogSize = { width: 1200, height: 630 }

// next/og renders outside the browser, so CSS variables are not available here.
// These mirror the tokens in src/app/globals.css; keep them in sync.
const ogTokens = {
  background: "#0a0a0a",
  foreground: "#ededed",
  accent: "#14b840",
  muted: "#9ca3af",
  border: "#1f2937",
} as const

export function renderOgImage({ eyebrow, headline }: { eyebrow: string; headline: string }) {
  const t = ogTokens
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: t.background,
          backgroundImage: `radial-gradient(circle at 85% 20%, ${t.accent}33 0%, transparent 45%)`,
          color: t.foreground,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: t.accent }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: t.accent }} />
          {eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 34, color: t.muted }}>{profile.name}</div>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1 }}>{headline}</div>
        </div>
        <div style={{ display: "flex", gap: 56, borderTop: `1px solid ${t.border}`, paddingTop: 28 }}>
          {heroStats.map((s) => (
            <div key={s.label} style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 44, fontWeight: 800, color: t.accent }}>{s.value}</div>
              <div style={{ fontSize: 20, color: t.muted, textTransform: "uppercase" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    ogSize,
  )
}
