import type { Position } from "@/lib/sim-engine";

type Props = { history: number[]; positions: Position[]; decimals: number };

export function PriceChart({ history, positions, decimals }: Props) {
  const W = 800;
  const H = 280;
  const levels = positions.flatMap((p) => [p.entry, p.tp, p.sl]);
  const all = [...history, ...levels];
  if (all.length === 0) return null;
  let min = Math.min(...all);
  let max = Math.max(...all);
  if (max - min < 1e-9) {
    max += 1;
    min -= 1;
  }
  const pad = (max - min) * 0.08;
  min -= pad;
  max += pad;
  const y = (v: number) => H - ((v - min) / (max - min)) * H;
  const step = history.length > 1 ? W / (history.length - 1) : W;
  const points = history.map((v, i) => `${(i * step).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const last = history[history.length - 1] ?? 0;
  const first = history[0] ?? last;
  const up = last >= first;
  const setups = new Map<number, Position>();
  for (const p of positions) if (!setups.has(p.setupId)) setups.set(p.setupId, p);

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-64 w-full sm:h-72" role="img" aria-label="Illustrative price chart">
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} className="stroke-border" strokeWidth="1" />
        ))}
        {[...setups.values()].map((p) => (
          <g key={p.setupId}>
            <line x1="0" x2={W} y1={y(p.tp)} y2={y(p.tp)} className="stroke-up" strokeDasharray="5 5" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line x1="0" x2={W} y1={y(p.sl)} y2={y(p.sl)} className="stroke-down" strokeDasharray="5 5" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line x1="0" x2={W} y1={y(p.entry)} y2={y(p.entry)} className="stroke-primary" strokeDasharray="2 4" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </g>
        ))}
        <polyline points={points} fill="none" className={up ? "stroke-up" : "stroke-down"} strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className={`absolute right-2 rounded px-1.5 py-0.5 font-mono text-[11px] font-bold text-background ${up ? "bg-up" : "bg-down"}`} style={{ top: `calc(${(y(last) / H) * 100}% - 10px)` }}>
        {last.toFixed(decimals)}
      </span>
    </div>
  );
}
