import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { TICKER_SEED, formatPrice, type TickerItem } from "@/lib/market";

export function Ticker() {
  const [items, setItems] = useState<TickerItem[]>(TICKER_SEED);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setItems((prev) =>
        prev.map((it) => {
          const drift = (Math.random() - 0.5) * 0.0016;
          return { ...it, price: it.price * (1 + drift), change: Math.round((it.change + drift * 100) * 100) / 100 };
        }),
      );
    }, 2500);
    return () => window.clearInterval(id);
  }, []);

  const row = [...items, ...items];
  return (
    <div className="relative flex h-9 items-center overflow-hidden border-b border-border bg-background/80 font-mono text-[11px]">
      <span className="z-10 flex h-full shrink-0 items-center gap-1.5 border-r border-border bg-background px-3 font-bold uppercase tracking-wider text-warn">
        <span className="h-1.5 w-1.5 rounded-full bg-warn animate-pulse-dot" />
        Illustrative prices
      </span>
      <div className="flex w-max animate-ticker gap-8 whitespace-nowrap pl-6" style={{ animationPlayState: paused ? "paused" : "running" }} aria-hidden="true">
        {row.map((it, i) => (
          <span key={`${it.symbol}-${i}`} className="flex items-center gap-2">
            <span className="text-muted-foreground">{it.symbol}</span>
            <span className="text-foreground">{formatPrice(it.price, it.decimals)}</span>
            <span className={it.change >= 0 ? "text-up" : "text-down"}>
              {it.change >= 0 ? "+" : ""}
              {it.change.toFixed(2)}%
            </span>
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Resume scrolling prices" : "Pause scrolling prices"}
        className="absolute right-0 z-10 flex h-full items-center border-l border-border bg-background px-3 text-muted-foreground hover:text-foreground"
      >
        {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
      </button>
    </div>
  );
}
