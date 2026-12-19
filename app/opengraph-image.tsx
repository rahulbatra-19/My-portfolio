import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteConfig } from "@/constants/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const colors = {
  page: "#0c0b09",
  card: "#14120f",
  cardInner: "#1d1a16",
  text: "#f4eee4",
  muted: "#b3aa9c",
  primary: "#e08a4c",
  warn: "#e08a4c",
  border: "rgba(244, 238, 228, 0.14)",
};

const stats = [
  { value: "450K+", label: "platform users" },
  { value: "$1M+", label: "ARR contributed" },
  { value: "3+", label: "years in production" },
] as const;

const techPills = ["LLMs & RAG", "Vector search", "Next.js", "TypeScript"];

export default async function OpengraphImage() {
  const assetsDir = join(process.cwd(), "assets");
  const [fontBold, fontMedium, fontLight] = await Promise.all([
    readFile(join(assetsDir, "fonts/BricolageGrotesque-Bold.ttf")),
    readFile(join(assetsDir, "fonts/BricolageGrotesque-Medium.ttf")),
    readFile(join(assetsDir, "fonts/BricolageGrotesque-Light.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: colors.page,
          fontFamily: "Bricolage",
          color: colors.text,
          position: "relative",
          overflow: "hidden",
          padding: "48px 52px 44px",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -160,
            left: -100,
            width: 520,
            height: 520,
            borderRadius: "50%",
            background: "rgba(224, 138, 76, 0.18)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -200,
            right: -120,
            width: 560,
            height: 560,
            borderRadius: "50%",
            background: "rgba(29, 26, 22, 0.9)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 120,
            right: 80,
            width: 280,
            height: 280,
            borderRadius: "50%",
            background: "rgba(224, 138, 76, 0.08)",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
            marginBottom: 36,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{ display: "flex", alignItems: "baseline", fontSize: 34 }}
            >
              <span style={{ color: colors.primary }}>Rahul</span>
              <span style={{ fontWeight: 700 }}>Batra</span>
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 10,
                width: 44,
                height: 6,
                borderRadius: 9999,
                background: colors.primary,
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 18px",
              borderRadius: 9999,
              background: colors.card,
              border: `1px solid ${colors.border}`,
              fontSize: 17,
              fontWeight: 500,
              color: colors.muted,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 9999,
                background: "#3dd68c",
                display: "flex",
              }}
            />
            Open to opportunities
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            justifyContent: "center",
            position: "relative",
            maxWidth: 960,
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: -1.5,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>AI + Full Stack</span>
            <span style={{ color: colors.primary }}>Engineer</span>
          </div>
          <p
            style={{
              marginTop: 24,
              fontSize: 24,
              fontWeight: 300,
              lineHeight: 1.45,
              color: colors.muted,
              display: "flex",
            }}
          >
            {siteConfig.shortDescription}
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginTop: 22,
              gap: 12,
              fontSize: 19,
              fontWeight: 500,
              color: colors.text,
            }}
          >
            <span style={{ color: colors.primary }}>BoloSign</span>
            <span style={{ color: colors.muted }}>·</span>
            <span style={{ color: colors.muted }}>AI-first e-signature SaaS</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 16,
            marginTop: 32,
            position: "relative",
          }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                padding: "18px 22px",
                borderRadius: 24,
                background: colors.card,
                border: `1px solid ${colors.border}`,
              }}
            >
              <span
                style={{
                  fontSize: 36,
                  fontWeight: 700,
                  color: stat.label.includes("ARR") ? colors.warn : colors.primary,
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </span>
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 500,
                  color: colors.muted,
                  marginTop: 8,
                  textTransform: "uppercase",
                  letterSpacing: 1.5,
                  display: "flex",
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            gap: 10,
            marginTop: 18,
            position: "relative",
          }}
        >
          {techPills.map((label, i) => (
            <div
              key={label}
              style={{
                display: "flex",
                padding: "9px 16px",
                borderRadius: 9999,
                fontSize: 15,
                fontWeight: 500,
                background: i === 0 ? "rgba(224, 138, 76, 0.15)" : colors.cardInner,
                color: i === 0 ? colors.primary : colors.text,
                border:
                  i === 0
                    ? `1px solid rgba(224, 138, 76, 0.35)`
                    : `1px solid ${colors.border}`,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Bricolage",
          data: fontLight,
          weight: 300,
          style: "normal",
        },
        {
          name: "Bricolage",
          data: fontMedium,
          weight: 500,
          style: "normal",
        },
        {
          name: "Bricolage",
          data: fontBold,
          weight: 700,
          style: "normal",
        },
      ],
    },
  );
}