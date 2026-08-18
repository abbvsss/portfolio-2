import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0b",
          borderRadius: 14,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            fontSize: 34,
            fontWeight: 600,
            color: "#f5f5f7",
            letterSpacing: -1,
          }}
        >
          A
          <div
            style={{
              width: 6,
              height: 6,
              marginLeft: 3,
              marginBottom: 6,
              borderRadius: 999,
              background: "#5b8cff",
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
