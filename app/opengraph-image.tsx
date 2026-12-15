import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(180deg, #0B0B0F 0%, #121218 100%)",
          color: "#F4F4F5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: "#7C6CF0",
            }}
          />
          <div style={{ fontSize: 24, color: "#A1A1AA", letterSpacing: 2 }}>PORTFOLIO</div>
        </div>
        <div style={{ fontSize: 72, fontWeight: 700, display: "flex" }}>Garvil Shah</div>
        <div style={{ fontSize: 34, color: "#7C6CF0", marginTop: 8, display: "flex" }}>
          AI/ML &amp; Data Engineer
        </div>
        <div style={{ fontSize: 24, color: "#A1A1AA", marginTop: 24, maxWidth: 900, display: "flex" }}>
          M.S. CS, Illinois Tech. Model compression, federated learning, agentic AI.
        </div>
      </div>
    ),
    { ...size }
  );
}
