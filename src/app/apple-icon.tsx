import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#F6EED6",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 132,
            height: 132,
            borderRadius: 28,
            background: "#2045CD",
            border: "6px solid #24221F",
            transform: "translate(9px, 9px)",
          }}
        />
        <div
          style={{
            width: 132,
            height: 132,
            borderRadius: 28,
            background: "#E53835",
            border: "6px solid #24221F",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#FCF8EB",
            fontSize: 92,
            fontWeight: 900,
            letterSpacing: "-0.04em",
          }}
        >
          V
        </div>
        <div
          style={{
            position: "absolute",
            right: 30,
            bottom: 30,
            width: 26,
            height: 26,
            borderRadius: 999,
            background: "#FFD331",
            border: "5px solid #24221F",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
