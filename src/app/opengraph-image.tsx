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
          backgroundColor: "#F6F2E9",
          padding: "42px",
          fontFamily: "serif",
          color: "#141210",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#FFFDF8",
            border: "4px solid #141210",
            boxShadow: "12px 12px 0px #141210",
            padding: "52px 60px",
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
                gap: "8px",
                padding: "10px 20px",
                backgroundColor: "#F7D86A",
                border: "3px solid #141210",
                fontSize: "28px",
                fontWeight: 700,
                fontStyle: "italic",
              }}
            >
              SK.
            </div>
            <div
              style={{
                display: "flex",
                padding: "10px 20px",
                backgroundColor: "#DAF2E4",
                border: "3px solid #141210",
                color: "#1F7A52",
                fontSize: "18px",
                fontWeight: 700,
                fontFamily: "sans-serif",
              }}
            >
              OPEN TO WORK • IMMEDIATE JOINER
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div
              style={{
                fontSize: "88px",
                fontWeight: 700,
                lineHeight: 0.98,
                display: "flex",
              }}
            >
              Sohit Kumar
            </div>
            <div
              style={{
                fontSize: "34px",
                fontWeight: 700,
                fontStyle: "italic",
                color: "#E85D2A",
                display: "flex",
              }}
            >
              Full-Stack Developer • Agentic AI &amp; Web
            </div>
            <div
              style={{
                fontSize: "22px",
                color: "#4A453E",
                fontFamily: "sans-serif",
                display: "flex",
              }}
            >
              Next.js 15, TypeScript, PostgreSQL, LangGraph, RAG &amp; MCP Systems.
            </div>
          </div>

          <div style={{ display: "flex", gap: "16px", fontFamily: "sans-serif" }}>
            {[
              { label: "IIT Roorkee • Agentic AI", bg: "#DFEAFF" },
              { label: "8.67 MCA CGPA", bg: "#FBF0C0" },
              { label: "9+ Shipped Apps", bg: "#FBE6D4" },
            ].map((pill) => (
              <div
                key={pill.label}
                style={{
                  display: "flex",
                  padding: "12px 22px",
                  backgroundColor: pill.bg,
                  border: "3px solid #141210",
                  boxShadow: "4px 4px 0px #141210",
                  fontSize: "19px",
                  fontWeight: 700,
                }}
              >
                {pill.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
