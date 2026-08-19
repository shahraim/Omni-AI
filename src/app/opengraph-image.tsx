import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/seo";

export const runtime = "edge";
export const alt = `${siteConfig.name} — Free All-in-One AI Toolkit`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #1a1a2e 0%, #2d1b69 50%, #1a1a2e 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #7c5cfc, #c44cfc)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "32px",
            }}
          >
            ✨
          </div>
          <span style={{ fontSize: "48px", fontWeight: 800, color: "white" }}>
            {siteConfig.name}
          </span>
        </div>
        <p
          style={{
            fontSize: "32px",
            fontWeight: 600,
            color: "#c4b5fd",
            textAlign: "center",
            maxWidth: "800px",
            lineHeight: 1.4,
          }}
        >
          {siteConfig.tagline}
        </p>
        <p
          style={{
            fontSize: "22px",
            color: "#94a3b8",
            marginTop: "20px",
            textAlign: "center",
          }}
        >
          AI Images · Translator · Text-to-Speech · Speech-to-Text · Image-to-Prompt
        </p>
        <div
          style={{
            marginTop: "40px",
            padding: "12px 32px",
            borderRadius: "12px",
            background: "linear-gradient(135deg, #7c5cfc, #c44cfc)",
            color: "white",
            fontSize: "20px",
            fontWeight: 700,
          }}
        >
          Start Free — No Credit Card Required
        </div>
      </div>
    ),
    { ...size }
  );
}
