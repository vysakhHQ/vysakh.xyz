import { ImageResponse } from "next/og";

export const alt = "Vysakh Methalayil — vysakh.xyz personal engineering homepage";
export const size = {
  width: 1200,
  height: 630,
};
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
          background: "#F6EED6",
          padding: "64px 72px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid #24221F",
            paddingBottom: 20,
          }}
        >
          <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: "#24221F" }}>
            vysakh.xyz
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#524B42" }}>
            Chennai, India · SRM 2024–2028
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              fontSize: 152,
              fontWeight: 900,
              lineHeight: 0.9,
              letterSpacing: "0.02em",
              color: "#E53835",
              textShadow: "8px 8px 0px #2045CD",
            }}
          >
            VYSAKH
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 34,
              color: "#24221F",
              maxWidth: 880,
              lineHeight: 1.3,
            }}
          >
            Backend systems, drone telemetry &amp; playful web craft.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 28,
            fontSize: 22,
            color: "#524B42",
            borderTop: "2px solid #24221F",
            paddingTop: 20,
          }}
        >
          <span>AeroFleet</span>
          <span>·</span>
          <span>Webhook Delivery Service</span>
          <span>·</span>
          <span>SecureShare</span>
          <span>·</span>
          <span>Accordify</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
