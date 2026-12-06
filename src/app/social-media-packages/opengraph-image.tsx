import { ImageResponse } from "next/og";

export const alt = "Zaina Productions social media packages, from ₹9,999 a month";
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
          justifyContent: "space-between",
          backgroundColor: "#050505",
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 75% 15%, rgba(224,71,59,0.18), transparent 60%)",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 12, height: 12, backgroundColor: "#f2574a" }} />
          <div
            style={{
              color: "#9a9aa2",
              fontSize: 24,
              letterSpacing: 6,
              textTransform: "uppercase",
            }}
          >
            Zaina Productions
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              color: "#f4f2ee",
              fontSize: 76,
              fontWeight: 600,
              letterSpacing: -2,
              lineHeight: 1.1,
              maxWidth: 980,
            }}
          >
            Social media packages,&nbsp;
            <span style={{ color: "#f2574a" }}>handled every month.</span>
          </div>
          <div
            style={{
              marginTop: 28,
              color: "#9a9aa2",
              fontSize: 30,
              maxWidth: 900,
              lineHeight: 1.45,
            }}
          >
            Reels, posters, stories and posting on Instagram and Facebook.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 28,
            color: "#9a9aa2",
            fontSize: 22,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          <div>zainasolutions.com</div>
          <div style={{ display: "flex", color: "#f4f2ee", fontSize: 34, letterSpacing: 0, textTransform: "none", fontWeight: 600 }}>
            From ₹9,999 / month
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
