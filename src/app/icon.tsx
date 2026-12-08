import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#11161b",
          borderRadius: 7,
        }}
      >
        <svg width="32" height="32" viewBox="0 0 32 32">
          <line x1="9" y1="22" x2="16" y2="10" stroke="#2a3138" strokeWidth="1.6" />
          <line x1="16" y1="10" x2="23" y2="22" stroke="#2a3138" strokeWidth="1.6" />
          <line x1="9" y1="22" x2="23" y2="22" stroke="#2a3138" strokeWidth="1.6" />
          <circle cx="16" cy="10" r="3.4" fill="#f2a33c" />
          <circle cx="9" cy="22" r="3.4" fill="#f2a33c" />
          <circle cx="23" cy="22" r="3.4" fill="#5ee6a5" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
