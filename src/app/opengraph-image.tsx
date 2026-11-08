import { ImageResponse } from "next/og";
export const dynamic = "force-static";
export const alt = "1wxxk — 이해하고, 실험하고, 검증합니다.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        background: "#fafaf7",
        color: "#222b28",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: "65px 75px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: 18, color: "#196956", letterSpacing: 3 }}>
        FIELD NOTES / EXPERIMENTS / PROJECTS
      </div>
      <div
        style={{
          fontSize: 84,
          fontWeight: 700,
          letterSpacing: -4,
          display: "flex",
          flexDirection: "column",
          marginTop: 65,
          lineHeight: 1.05,
        }}
      >
        <span>1wxxk</span>
      </div>
      <div
        style={{
          display: "flex",
          borderTop: "1px solid #dedfd7",
          marginTop: "auto",
          paddingTop: 24,
          justifyContent: "space-between",
          fontSize: 19,
          color: "#69716b",
        }}
      >
        <span>Understand. Experiment. Verify.</span>
        <span>Java / Spring Boot / Database</span>
      </div>
    </div>,
    size,
  );
}
