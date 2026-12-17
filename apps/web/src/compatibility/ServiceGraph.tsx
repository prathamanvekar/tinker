import type { Service } from "../../../../packages/shared/src/compatibility";
export default function ServiceGraph({
  services,
  versions,
  selected,
}: {
  services: Service[];
  versions?: Record<string, string>;
  selected: string;
}) {
  const width = Math.max(600, services.length * 185);
  return (
    <div
      className="service-graph"
      tabIndex={0}
      role="region"
      aria-label="Service dependency graph"
    >
      <svg
        viewBox={`0 0 ${width} 200`}
        style={{ minWidth: Math.min(width, 1000) }}
        role="img"
        aria-label="Arrows point from each service to the service it depends on"
      >
        <defs>
          <marker
            id="dependency-arrow"
            markerWidth="7"
            markerHeight="7"
            refX="6"
            refY="3.5"
            orient="auto"
          >
            <path d="M0,0 L7,3.5 L0,7" fill="currentColor" />
          </marker>
        </defs>
        {services.flatMap((s, i) =>
          s.dependencies.map((d) => {
            const j = services.findIndex((t) => t.id === d);
            if (j < 0) return null;
            const from = 95 + i * 185,
              to = 95 + j * 185;
            return (
              <path
                key={s.id + d}
                d={`M${from},90 C${from},${20 + (i % 3) * 12} ${to},${20 + (i % 3) * 12} ${to},90`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                markerEnd="url(#dependency-arrow)"
              />
            );
          }),
        )}
        {services.map((s, i) => (
          <g
            key={s.id}
            className={selected === s.id ? "graph-node selected" : "graph-node"}
          >
            <rect x={15 + i * 185} y="95" width="160" height="72" rx="10" />
            <text x={95 + i * 185} y="124" textAnchor="middle">
              {s.name.slice(0, 22)}
            </text>
            <text
              className="graph-version"
              x={95 + i * 185}
              y="147"
              textAnchor="middle"
            >
              {versions?.[s.id] || s.currentVersion}
            </text>
          </g>
        ))}
      </svg>
      <p>
        Arrows show service dependencies. This view reflects recorded analysis,
        not running infrastructure.
      </p>
    </div>
  );
}
