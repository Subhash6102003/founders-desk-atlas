export interface DonutSlice {
  label: string;
  value: number;
  color: string;
  detail?: string;
}

interface DonutChartProps {
  slices: DonutSlice[];
  centerLabel: string;
  centerValue: string;
  size?: number;
}

export function DonutChart({ slices, centerLabel, centerValue, size = 180 }: DonutChartProps) {
  const total = Math.max(
    slices.reduce((sum, s) => sum + Math.max(0, s.value), 0),
    0.0001
  );
  const stroke = 22;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={`${centerLabel}: ${centerValue}`}
        style={{ flexShrink: 0 }}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--bg-inset)"
          strokeWidth={stroke}
        />
        {slices.map((s) => {
          const val = Math.max(0, s.value);
          const frac = val / total;
          const dash = frac * circumference;
          const curOffset = offset;
          offset += dash;
          return (
            <circle
              key={s.label}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={s.color}
              strokeWidth={stroke}
              strokeDasharray={`${dash} ${circumference}`}
              strokeDashoffset={-curOffset}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
              style={{ transition: 'stroke-dasharray 200ms cubic-bezier(0.32, 0.72, 0, 1), stroke-dashoffset 200ms cubic-bezier(0.32, 0.72, 0, 1)' }}
            />
          );
        })}
        <text
          x="50%"
          y="47%"
          textAnchor="middle"
          fill="var(--ink-primary)"
          fontFamily="var(--font-mono)"
          fontSize="17"
          fontWeight="600"
        >
          {centerValue}
        </text>
        <text
          x="50%"
          y="60%"
          textAnchor="middle"
          fill="var(--ink-muted)"
          fontFamily="var(--font-mono)"
          fontSize="10"
        >
          {centerLabel}
        </text>
      </svg>

      <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '170px', flex: 1 }}>
        {slices.map((s) => {
          const pct = (Math.max(0, s.value) / total) * 100;
          return (
            <li
              key={s.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                fontSize: '0.82rem',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--ink-secondary)' }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '2px',
                    background: s.color,
                    flexShrink: 0,
                  }}
                />
                {s.label}
              </span>
              <span className="mono tabular" style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>
                {s.detail ?? `${pct.toFixed(0)}%`}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
