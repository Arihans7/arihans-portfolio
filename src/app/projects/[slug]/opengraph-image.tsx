import { ImageResponse } from "next/og";
import { loadOgFonts } from "@/src/lib/ogFonts";
import { caseStudies, getCaseStudy } from "@/src/data/caseStudies";

export const alt = "Project case study by Arihans Khot";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  const title = (study?.title ?? "Case Study").toUpperCase();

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
          <span>{(study?.eyebrow ?? "Case Study").toUpperCase()}</span>
          <span>AK.</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: title.length > 12 ? 110 : 150, fontWeight: 900, lineHeight: 0.95, letterSpacing: -6 }}>
            {title}
          </div>
          <div style={{ marginTop: 32, fontSize: 28, lineHeight: 1.4, color: "#d4d4d4", maxWidth: 1000 }}>
            {study?.tagline ?? ""}
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {(study?.stack ?? []).slice(0, 6).map((tech) => (
            <div
              key={tech}
              style={{ display: "flex", border: "1px solid #3f3f46", borderRadius: 999, padding: "10px 22px", fontSize: 22, color: "#e5e5e5" }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: await loadOgFonts() }
  );
}
