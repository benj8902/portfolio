const nodes = [
  { id: "widget", x: 20, y: 140, w: 150, h: 60, label: "Embed Widget", sub: "one <script> tag" },
  { id: "api", x: 250, y: 140, w: 170, h: 60, label: "Next.js API", sub: "tool-use orchestration" },
  { id: "claude", x: 500, y: 50, w: 170, h: 60, label: "Claude API", sub: "tool use, grounded answers" },
  { id: "supabase", x: 500, y: 150, w: 170, h: 60, label: "Supabase Postgres", sub: "RLS per tenant" },
  { id: "dashboard", x: 500, y: 250, w: 170, h: 60, label: "Owner Dashboard", sub: "leads, RLS-scoped" },
];

const edges: [string, string][] = [
  ["widget", "api"],
  ["api", "claude"],
  ["api", "supabase"],
  ["supabase", "dashboard"],
];

function center(node: (typeof nodes)[number]) {
  return { x: node.x + node.w / 2, y: node.y + node.h / 2 };
}

function edgePath(fromId: string, toId: string) {
  const from = nodes.find((n) => n.id === fromId)!;
  const to = nodes.find((n) => n.id === toId)!;
  const fromRight = from.x + from.w;
  const fromCenter = center(from);
  const toCenter = center(to);
  const startX = toCenter.x > fromCenter.x ? fromRight : from.x;
  const endX = toCenter.x > fromCenter.x ? to.x : to.x + to.w;
  return `M ${startX} ${fromCenter.y} C ${(startX + endX) / 2} ${fromCenter.y}, ${(startX + endX) / 2} ${toCenter.y}, ${endX} ${toCenter.y}`;
}

export function ArchitectureDiagram() {
  return (
    <figure>
      <svg
        viewBox="0 0 700 330"
        className="h-auto w-full"
        role="img"
        aria-labelledby="arch-diagram-title arch-diagram-desc"
      >
        <title id="arch-diagram-title">FrontDesk AI architecture</title>
        <desc id="arch-diagram-desc">
          The embed widget calls the Next.js API, which calls the Claude API for tool-use
          orchestration and reads/writes Supabase Postgres under row-level security. The owner
          dashboard reads the same Postgres data, scoped by the same row-level security.
        </desc>
        <g fill="none" stroke="var(--color-border)" strokeWidth={1.5}>
          {edges.map(([from, to]) => (
            <path key={`${from}-${to}`} d={edgePath(from, to)} />
          ))}
        </g>
        {nodes.map((node) => (
          <g key={node.id}>
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height={node.h}
              rx={10}
              fill="var(--color-surface)"
              stroke="var(--color-border)"
            />
            <text
              x={node.x + node.w / 2}
              y={node.y + node.h / 2 - 4}
              textAnchor="middle"
              fontSize={13}
              fill="var(--color-text)"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {node.label}
            </text>
            <text
              x={node.x + node.w / 2}
              y={node.y + node.h / 2 + 15}
              textAnchor="middle"
              fontSize={10}
              fill="var(--color-text-muted)"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {node.sub}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-3 font-mono text-xs text-text-muted">
        widget → Next.js API → Claude + Supabase · owner dashboard reads the same
        row-level-secured data
      </figcaption>
    </figure>
  );
}
