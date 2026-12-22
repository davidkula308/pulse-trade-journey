import { makeCandles } from "@/lib/market";

const CANDLES = makeCandles(110, 7);

/** Decorative candlestick strip behind the hero (seeded, identical on server and client). */
export function HeroCandles() {
  const min = Math.min(...CANDLES.map((c) => c.l));
  const max = Math.max(...CANDLES.map((c) => c.h));
  const H = 120;
  const y = (v: number) => H - ((v - min) / (max - min)) * H;
  const w = 10;
  return (
    <svg viewBox={`0 0 ${CANDLES.length * w} ${H}`} preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-1/2 h-40 w-full -translate-y-1/2 opacity-40" aria-hidden="true">
      {CANDLES.map((c, i) => {
        const up = c.c >= c.o;
        const cls = up ? "fill-up stroke-up" : "fill-down stroke-down";
        return (
          <g key={i} className={cls}>
            <line x1={i * w + w / 2} x2={i * w + w / 2} y1={y(c.h)} y2={y(c.l)} strokeWidth="0.8" />
            <rect x={i * w + 2} width={w - 4} y={y(Math.max(c.o, c.c))} height={Math.max(1, Math.abs(y(c.o) - y(c.c)))} />
          </g>
        );
      })}
    </svg>
  );
}
