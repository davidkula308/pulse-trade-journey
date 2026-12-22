/** Seed values for the illustrative price ticker; none of these prices are live. */
export type TickerItem = { symbol: string; price: number; change: number; decimals: number };

export const TICKER_SEED: TickerItem[] = [
  { symbol: "BTC/USD", price: 45297.53, change: 0.12, decimals: 2 },
  { symbol: "ETH/USD", price: 1467.86, change: -1.2, decimals: 2 },
  { symbol: "XAU/USD", price: 3577.59, change: -0.81, decimals: 2 },
  { symbol: "SOL/USD", price: 57.34, change: -0.62, decimals: 4 },
  { symbol: "BNB/USD", price: 441.3, change: 0.04, decimals: 4 },
  { symbol: "XRP/USD", price: 0.7381, change: -2.29, decimals: 5 },
  { symbol: "DOGE/USD", price: 0.04732, change: -1.31, decimals: 5 },
  { symbol: "ADA/USD", price: 0.1229, change: -2.69, decimals: 5 },
  { symbol: "AVAX/USD", price: 5.574, change: -3.45, decimals: 4 },
  { symbol: "LINK/USD", price: 7.546, change: -1.72, decimals: 4 },
  { symbol: "LTC/USD", price: 41.71, change: 0.22, decimals: 4 },
  { symbol: "TRX/USD", price: 0.2789, change: -0.29, decimals: 5 },
];

export function formatPrice(value: number, decimals: number): string {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** Small deterministic PRNG so server and client render the same decorative chart. */
export function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Candle = { o: number; c: number; h: number; l: number };

export function makeCandles(count: number, seed: number): Candle[] {
  const rnd = mulberry32(seed);
  const out: Candle[] = [];
  let price = 100;
  for (let i = 0; i < count; i++) {
    const o = price;
    const c = o + (rnd() - 0.5) * 1.6 + Math.sin(i / 9) * 0.25;
    const h = Math.max(o, c) + rnd() * 0.5;
    const l = Math.min(o, c) - rnd() * 0.5;
    out.push({ o, c, h, l });
    price = c;
  }
  return out;
}
