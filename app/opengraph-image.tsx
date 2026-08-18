import { ImageResponse } from "next/og";
import { profile, achievement } from "@/config/profile";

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
          background: "#0a0a0b",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#5b8cff", letterSpacing: 2 }}>
          {achievement.programShort} · {achievement.eyebrow.toUpperCase()}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 600, color: "#f5f5f7", letterSpacing: -2 }}>
            {profile.name}
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "rgba(245,245,247,0.64)" }}>
            {profile.role} — {profile.focusAreas.join(" · ")}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 600,
              color: "#0a0a0b",
              background: "#5b8cff",
              padding: "10px 22px",
              borderRadius: 999,
            }}
          >
            {achievement.result}
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "rgba(245,245,247,0.64)" }}>
            {achievement.program}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
