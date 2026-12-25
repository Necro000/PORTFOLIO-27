import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Sohit Kumar — Full-Stack Developer • AI & Web";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#07090F",
          backgroundImage:
            "radial-gradient(circle at 12% 18%, rgba(245,158,11,0.18), transparent 42%), radial-gradient(circle at 88% 82%, rgba(56,189,248,0.16), transparent 44%)",
          padding: "64px 72px",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: "34px",
              fontWeight: 800,
              letterSpacing: "-0.04em",
            }}
          >
            <span>SK</span>
            <span
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#F59E0B",
                display: "flex",
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "9999px",
              backgroundColor: "rgba(16,185,129,0.14)",
              border: "1px solid rgba(16,185,129,0.35)",
              color: "#34D399",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            OPEN TO WORK • IMMEDIATE JOINER
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
              display: "flex",
            }}
          >
            Sohit Kumar
          </div>
          <div
            style={{
              fontSize: "32px",
              fontWeight: 600,
              color: "#F59E0B",
              display: "flex",
            }}
          >
            Full-Stack Developer • AI & Web
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#94A3B8",
              maxWidth: "880px",
              lineHeight: 1.45,
              display: "flex",
            }}
          >
            Shipping Next.js, TypeScript, Node.js, PostgreSQL platforms and LangGraph / RAG / MCP agentic AI workflows.
          </div>
        </div>

        <div style={{ display: "flex", gap: "16px" }}>
          {["IIT Roorkee • Agentic AI", "8.67 MCA CGPA", "9+ Shipped Apps"].map(
            (label) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  padding: "12px 20px",
                  borderRadius: "12px",
                  backgroundColor: "rgba(13,17,28,0.9)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "#E2E8F0",
                  fontSize: "19px",
                  fontWeight: 600,
                }}
              >
                {label}
              </div>
            )
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}
