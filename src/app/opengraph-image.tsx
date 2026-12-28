import { ImageResponse } from "next/og";

export const alt = "My Vault — Amolika Saha | AI Systems Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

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
          padding: "76px 88px",
          backgroundColor: "#0d0907",
          backgroundImage:
            "radial-gradient(circle at 80% 25%, rgba(232,112,42,0.28) 0%, rgba(232,112,42,0.14) 26%, rgba(232,112,42,0.04) 55%, rgba(13,9,7,0) 80%)",
          color: "#f5efe9",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <svg width="34" height="34" viewBox="0 0 256 256" fill="#f5efe9">
            <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z" />
          </svg>
          <span style={{ fontSize: 30, fontStyle: "italic", color: "#f5efe9" }}>
            My Vault
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <span style={{ fontSize: 34, fontStyle: "italic", color: "#cbbcb0" }}>
            Hello. I&apos;m
          </span>
          <span
            style={{
              fontSize: 94,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 0.98,
              color: "#f5efe9",
            }}
          >
            Amolika Saha.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#a8988a",
          }}
        >
          <span>OreCast · NutrInspect · Agentic Pharmacy · Fake News RAG</span>
          <span style={{ color: "#e8702a", fontWeight: 600 }}>GPA 9.10 / 10</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
