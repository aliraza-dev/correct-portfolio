import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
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
          background: "linear-gradient(135deg, #22d3ee, #34d399)",
          color: "#04121a",
          fontSize: 92,
          fontWeight: 800,
        }}
      >
        AR
      </div>
    ),
    size,
  );
}
