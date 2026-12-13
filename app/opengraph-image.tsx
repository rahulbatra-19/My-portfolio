import { ImageResponse } from "next/og";
import { siteConfig } from "@/constants/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0e1117",
        backgroundImage:
          "radial-gradient(circle at 0% 0%, rgba(98,134,255,0.22), transparent 45%), radial-gradient(circle at 100% 100%, rgba(98,134,255,0.16), transparent 45%)",
        padding: "80px",
        color: "#e8eaf0",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          fontSize: 40,
          fontWeight: 700,
        }}
      >
        <span style={{ color: "#e8eaf0" }}>Rahul</span>
        <span style={{ color: "#6286ff" }}>Batra</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.05 }}>
          AI + Full Stack
        </div>
        <div
          style={{
            fontSize: 80,
            fontWeight: 700,
            lineHeight: 1.05,
            color: "#6286ff",
          }}
        >
          Engineer
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 32,
            color: "#9aa3b8",
            marginTop: 28,
            maxWidth: 980,
            lineHeight: 1.35,
          }}
        >
          {siteConfig.shortDescription}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 28,
          color: "#9aa3b8",
        }}
      >
        <div
          style={{
            width: 16,
            height: 16,
            borderRadius: 9999,
            background: "#6286ff",
            display: "flex",
          }}
        />
        LLMs · RAG · Vector Search · 450K+ users
      </div>
    </div>,
    { ...size },
  );
}
