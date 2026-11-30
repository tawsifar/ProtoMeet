// Small area chart that draws itself in (CSS stroke animation), like the trend line in the reference dashboard.
export function Sparkline({ values, className }: { values: number[]; className?: string }) {
  if (values.length < 2) return null;
  const w = 220, h = 70, pad = 4;
  const max = Math.max(...values), min = Math.min(...values);
  const pts = values.map((v, i) => [pad + (i / (values.length - 1)) * (w - pad * 2), h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2)]);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${line} L${pts.at(-1)![0].toFixed(1)},${h} L${pts[0][0].toFixed(1)},${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} aria-hidden>
      <defs>
        <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-accent-500)" stopOpacity="0.25" />
          <stop offset="100%" stopColor="var(--color-accent-500)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#spark-fill)" className="animate-rise" />
      <path d={line} fill="none" stroke="var(--color-accent-600)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset="1" className="animate-draw" />
      <circle cx={pts.at(-1)![0]} cy={pts.at(-1)![1]} r="4" fill="var(--color-accent-600)" stroke="white" strokeWidth="2" className="animate-rise [animation-delay:1.2s]" />
    </svg>
  );
}
