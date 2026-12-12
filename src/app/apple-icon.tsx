import { ImageResponse } from "next/og";
import { loadOgFonts } from "@/src/lib/ogFonts";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Geist",
          background: "#0b0b0b",
          color: "white",
          fontSize: 92,
          fontWeight: 900,
          letterSpacing: -8,
        }}
      >
        AK.
      </div>
    ),
    { ...size, fonts: await loadOgFonts() }
  );
}
