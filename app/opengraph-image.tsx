import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.title}`;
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
          padding: 80,
          background:
            "radial-gradient(circle at 15% 10%, rgba(34,211,238,0.28), transparent 45%), radial-gradient(circle at 90% 95%, rgba(52,211,153,0.22), transparent 45%), #07090d",
          color: "#e8edf4",
        }}
      >
        <div
          style={{
            width: 88,
            height: 88,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 20,
            background: "linear-gradient(135deg, #22d3ee, #34d399)",
            color: "#04121a",
            fontSize: 44,
            fontWeight: 800,
          }}
        >
          {profile.initials}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>
            {profile.name}
          </div>
          <div style={{ marginTop: 12, fontSize: 40, color: "#22d3ee" }}>
            {profile.title}
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#98a3b3" }}>
            NestJS · React · AWS · GCP · Kubernetes · Observability
          </div>
        </div>
      </div>
    ),
    size,
  );
}
