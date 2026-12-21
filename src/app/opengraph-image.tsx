// The preview image shown when someone shares your site link on LinkedIn,
// Slack, iMessage and so on. Next.js turns this code into a PNG at build time.

import { ImageResponse } from "next/og";

export const alt = "Ruqaiya Electricwala, Full-Stack Developer";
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
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #f0fdfa 0%, #fcfbf9 60%)",
          color: "#1c1917",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 48,
              background: "#0f766e",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 700,
            }}
          >
            RE
          </div>
          <div style={{ fontSize: 28, color: "#0f766e", fontWeight: 600 }}>
            Full-Stack Developer
          </div>
        </div>
        <div style={{ marginTop: 40, fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>
          Ruqaiya Electricwala
        </div>
        <div style={{ marginTop: 20, fontSize: 36, color: "#57534e", maxWidth: 900 }}>
          Turning ideas into interactive experiences, with and without AI.
        </div>
        <div style={{ marginTop: 48, width: 120, height: 8, borderRadius: 4, background: "#fb7185" }} />
      </div>
    ),
    size,
  );
}
