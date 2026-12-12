import { ImageResponse } from "next/og";
import { loadOgFonts } from "@/src/lib/ogFonts";

export const alt = "Arihans Khot, Full Stack Developer & AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link-preview card shown when the portfolio is shared (LinkedIn, WhatsApp, X...).
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          fontFamily: "Geist",
          background: "#0b0b0b",
          color: "white",
          padding: "64px 72px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 8, color: "#8a8a8a" }}>
          <span>PORTFOLIO</span>
          <span>AK.</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, letterSpacing: 10, color: "#9ca3af", marginBottom: 24 }}>
            FULL STACK DEVELOPER • AI ENGINEER
          </div>
          <div style={{ fontSize: 150, fontWeight: 900, lineHeight: 0.9, letterSpacing: -8 }}>ARIHANS</div>
          <div style={{ fontSize: 150, fontWeight: 900, lineHeight: 0.9, letterSpacing: -8 }}>KHOT</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26, color: "#d4d4d4" }}>
          <span>Engineering digital experiences that people remember.</span>
          <div style={{ display: "flex", alignItems: "center", gap: 12, background: "white", color: "black", padding: "12px 24px", borderRadius: 999, fontWeight: 700 }}>
            <div style={{ width: 14, height: 14, borderRadius: 999, background: "#10b981" }} />
            Open to work
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: await loadOgFonts() }
  );
}
