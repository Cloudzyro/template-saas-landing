import { ImageResponse } from "next/og";
import { site, hero } from "@/content/site";

export const dynamic = "force-static";

// Social preview image, written to /og.png at build time.
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0c2a22", color: "#ffffff", padding: 80 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 40, fontWeight: 600 }}>
          <div style={{ width: 60, height: 60, borderRadius: 16, background: "#c8f051", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 6, paddingBottom: 12 }}>
            <div style={{ width: 8, height: 16, borderRadius: 3, background: "#0c2a22" }} />
            <div style={{ width: 8, height: 26, borderRadius: 3, background: "#0c2a22" }} />
            <div style={{ width: 8, height: 36, borderRadius: 3, background: "#0c2a22" }} />
          </div>
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 500, letterSpacing: -2, lineHeight: 1.05, maxWidth: 1000 }}>{hero.title}</div>
          <div style={{ fontSize: 32, marginTop: 28, color: "#c8f051" }}>{site.tagline}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
