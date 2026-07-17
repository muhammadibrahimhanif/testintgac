export function DawnArc({
  dayNumber,
  totalDays,
  label,
}: {
  dayNumber: number;
  totalDays: number;
  label: string;
}) {
  const r = 92;
  const cx = 120;
  const cy = 108;
  const path = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;
  const circumference = Math.PI * r;
  const progress = Math.min(Math.max(dayNumber / totalDays, 0), 1);
  const offset = circumference * (1 - progress);

  return (
    <svg viewBox="0 0 240 124" className="w-full" role="img" aria-label={label}>
      <defs>
        <linearGradient id="dawnGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--color-secondary)" />
          <stop offset="100%" stopColor="var(--color-primary)" />
        </linearGradient>
      </defs>
      <path d={path} fill="none" stroke="var(--color-muted)" strokeWidth="14" strokeLinecap="round" />
      <path
        d={path}
        fill="none"
        stroke="url(#dawnGradient)"
        strokeWidth="14"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 0.6s ease-out" }}
      />
      <text
        x={cx}
        y={cy - 14}
        textAnchor="middle"
        className="fill-foreground"
        style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 30 }}
      >
        {dayNumber}
      </text>
      <text
        x={cx}
        y={cy + 8}
        textAnchor="middle"
        className="fill-muted-foreground"
        style={{ fontFamily: "var(--font-mono)", fontWeight: 600, fontSize: 12 }}
      >
        / {totalDays} hari
      </text>
    </svg>
  );
}
