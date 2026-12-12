import { ImageResponse } from "next/og";
import { loadOgFonts } from "@/src/lib/ogFonts";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Browser-tab icon: the "AK." monogram from the navbar.
export default async function Icon() {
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
          borderRadius: 14,
          fontSize: 34,
          fontWeight: 900,
          letterSpacing: -3,
        }}
      >
        AK.
      </div>
    ),
    { ...size, fonts: await loadOgFonts() }
  );
}
