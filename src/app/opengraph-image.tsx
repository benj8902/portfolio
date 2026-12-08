import { ImageResponse } from "next/og";
import { site } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const nodes: [number, number][] = [
  [70, 460], [210, 360], [380, 430], [520, 300], [130, 230],
  [320, 170], [500, 140], [660, 230], [700, 420], [580, 490],
];
const edges: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 2], [5, 6], [3, 6],
  [4, 7], [7, 8], [8, 5], [8, 9], [9, 6],
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#11161b",
          position: "relative",
        }}
      >
        <svg
          width="700"
          height="630"
          viewBox="0 0 700 630"
          style={{ position: "absolute", right: 0, top: 0, opacity: 0.9 }}
        >
          {edges.map(([a, b], i) => (
            <line
              key={i}
              x1={nodes[a][0]}
              y1={nodes[a][1]}
              x2={nodes[b][0]}
              y2={nodes[b][1]}
              stroke="#2a3138"
              strokeWidth={2}
            />
          ))}
          {nodes.map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i === 9 ? 13 : 9}
              fill={i === 9 ? "#5ee6a5" : "#f2a33c"}
              opacity={i === 9 ? 1 : 0.9}
            />
          ))}
        </svg>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 0 0 80px",
            maxWidth: 760,
          }}
        >
          <div style={{ display: "flex", fontSize: 88, fontWeight: 600, color: "#edeae3" }}>
            {site.name}
          </div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 32, color: "#f2a33c" }}>
            {site.role}
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 26, color: "#9aa3ab" }}>
            {site.tagline}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
