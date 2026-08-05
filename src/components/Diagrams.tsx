export function MetricSpark({
  values,
  accent = "signal",
}: {
  values: number[];
  accent?: "signal" | "forecast" | "ink";
}) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const w = 120;
  const h = 36;
  const points = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * w;
      const y = h - ((v - min) / range) * (h - 4) - 2;
      return `${x},${y}`;
    })
    .join(" ");

  const color =
    accent === "forecast" ? "#3d6b6b" : accent === "ink" ? "#1c1917" : "#c45c3e";

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="h-9 w-[7.5rem]"
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="1.75"
        strokeLinejoin="round"
        strokeLinecap="round"
        points={points}
      />
    </svg>
  );
}

export function ArchitectureDiagram() {
  return (
    <figure className="overflow-hidden rounded-sm border border-rule bg-paper-raised">
      <div className="flex items-center justify-between border-b border-rule px-4 py-2.5">
        <figcaption className="section-label">
          Fig. A — How the model decides
        </figcaption>
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ink-muted">
          HS-TransTCN
        </span>
      </div>
      <svg viewBox="0 0 640 240" className="h-auto w-full" role="img" aria-hidden>
        <defs>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" fill="#78716c" />
          </marker>
        </defs>

        <rect x="20" y="88" width="100" height="56" rx="4" fill="#ebe4d7" stroke="#b8afa0" />
        <text x="70" y="112" textAnchor="middle" fontSize="12" fill="#1c1917" fontFamily="Georgia,serif">
          Past prices
        </text>
        <text x="70" y="128" textAnchor="middle" fontSize="9" fill="#78716c" fontFamily="ui-monospace,monospace">
          INPUT DATA
        </text>

        <line x1="120" y1="116" x2="152" y2="116" stroke="#78716c" markerEnd="url(#arrow)" />

        <rect x="156" y="36" width="140" height="64" rx="4" fill="#faf7f1" stroke="#1c1917" strokeWidth="1.25" />
        <text x="226" y="62" textAnchor="middle" fontSize="13" fill="#1c1917" fontFamily="Georgia,serif">
          Big-picture AI
        </text>
        <text x="226" y="80" textAnchor="middle" fontSize="9" fill="#78716c" fontFamily="ui-monospace,monospace">
          TRANSFORMER
        </text>

        <rect x="156" y="132" width="140" height="64" rx="4" fill="#faf7f1" stroke="#3d6b6b" strokeWidth="1.25" />
        <text x="226" y="158" textAnchor="middle" fontSize="13" fill="#1c1917" fontFamily="Georgia,serif">
          Recent-detail AI
        </text>
        <text x="226" y="176" textAnchor="middle" fontSize="9" fill="#78716c" fontFamily="ui-monospace,monospace">
          TCN
        </text>

        <line x1="296" y1="68" x2="336" y2="108" stroke="#78716c" markerEnd="url(#arrow)" />
        <line x1="296" y1="164" x2="336" y2="124" stroke="#78716c" markerEnd="url(#arrow)" />

        <rect x="340" y="86" width="140" height="64" rx="4" fill="#c45c3e" fillOpacity="0.12" stroke="#c45c3e" strokeWidth="1.4" />
        <text x="410" y="112" textAnchor="middle" fontSize="13" fill="#1c1917" fontFamily="Georgia,serif">
          Smart mixer
        </text>
        <text x="410" y="130" textAnchor="middle" fontSize="9" fill="#9a3f28" fontFamily="ui-monospace,monospace">
          HORIZON GATE
        </text>

        <line x1="480" y1="118" x2="516" y2="118" stroke="#78716c" markerEnd="url(#arrow)" />

        <rect x="520" y="86" width="100" height="64" rx="4" fill="#3d6b6b" fillOpacity="0.12" stroke="#3d6b6b" />
        <text x="570" y="112" textAnchor="middle" fontSize="12" fill="#1c1917" fontFamily="Georgia,serif">
          Forecast
        </text>
        <text x="570" y="130" textAnchor="middle" fontSize="9" fill="#78716c" fontFamily="ui-monospace,monospace">
          NEXT DAYS
        </text>
      </svg>
      <p className="border-t border-rule px-4 py-2.5 text-xs leading-relaxed text-ink-muted">
        Two AI techniques look at the same data. A gate learns how much to trust
        each one depending on how far ahead we’re predicting.
      </p>
    </figure>
  );
}
