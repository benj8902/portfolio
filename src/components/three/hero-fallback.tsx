/** Static stand-in for the interactive node graph — used under reduced-motion or no WebGL. */
export function HeroFallback() {
  const nodes = [
    [40, 60], [140, 30], [230, 90], [310, 40], [90, 150],
    [200, 170], [330, 150], [60, 230], [180, 250], [290, 230],
  ];
  const edges: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 2], [5, 6], [3, 6],
    [4, 7], [7, 8], [8, 5], [8, 9], [9, 6],
  ];

  return (
    <svg
      viewBox="0 0 360 290"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke="var(--color-border)"
          strokeWidth={1}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i === 9 ? 7 : 5}
          fill={i === 9 ? "var(--color-pass)" : "var(--color-accent)"}
          opacity={i === 9 ? 1 : 0.85}
        />
      ))}
    </svg>
  );
}
