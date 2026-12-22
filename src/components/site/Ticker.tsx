import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

type MarketPrice = {
  symbol: string;
  price: number | null;
  change: number | null;
  decimals: number;
};

type CoinGeckoPrice = { usd?: number; usd_24h_change?: number };
type CoinGeckoResponse = Record<string, CoinGeckoPrice>;
type GoldPriceResponse = { price?: number };

const MARKETS = [
  { id: "bitcoin", symbol: "BTC/USD", decimals: 2 },
  { id: "ethereum", symbol: "ETH/USD", decimals: 2 },
  { id: "gold", symbol: "XAU/USD*", decimals: 2 },
  { id: "solana", symbol: "SOL/USD", decimals: 4 },
  { id: "binancecoin", symbol: "BNB/USD", decimals: 4 },
  { id: "ripple", symbol: "XRP/USD", decimals: 5 },
  { id: "dogecoin", symbol: "DOGE/USD", decimals: 5 },
  { id: "cardano", symbol: "ADA/USD", decimals: 5 },
  { id: "avalanche-2", symbol: "AVAX/USD", decimals: 4 },
  { id: "chainlink", symbol: "LINK/USD", decimals: 4 },
  { id: "litecoin", symbol: "LTC/USD", decimals: 4 },
  { id: "tron", symbol: "TRX/USD", decimals: 5 },
] as const;

const INITIAL_PRICES: MarketPrice[] = MARKETS.map(({ symbol, decimals }) => ({
  symbol,
  price: null,
  change: null,
  decimals,
}));

const COINGECKO_URL =
  "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin%2Cethereum%2Csolana%2Cbinancecoin%2Cripple%2Cdogecoin%2Ccardano%2Cavalanche-2%2Cchainlink%2Clitecoin%2Ctron&vs_currencies=usd&include_24hr_change=true";
const GOLD_URL = "https://api.gold-api.com/price/XAU";
const REFRESH_INTERVAL_MS = 60_000;

async function getMarketPrices(signal: AbortSignal): Promise<MarketPrice[]> {
  const [cryptoResult, goldResult] = await Promise.allSettled([
    fetch(COINGECKO_URL, { signal, cache: "no-store" }).then((response) => {
      if (!response.ok) throw new Error("Crypto market data request failed");
      return response.json() as Promise<CoinGeckoResponse>;
    }),
    fetch(GOLD_URL, { signal, cache: "no-store" }).then((response) => {
      if (!response.ok) throw new Error("Gold market data request failed");
      return response.json() as Promise<GoldPriceResponse>;
    }),
  ]);

  const crypto = cryptoResult.status === "fulfilled" ? cryptoResult.value : {};
  const gold = goldResult.status === "fulfilled" ? goldResult.value.price : undefined;
  const prices = MARKETS.map(({ id, symbol, decimals }): MarketPrice => {
    if (id === "gold") {
      return {
        symbol,
        price: typeof gold === "number" && Number.isFinite(gold) ? gold : null,
        change: null,
        decimals,
      };
    }

    const quote = crypto[id];
    return {
      symbol,
      price: typeof quote?.usd === "number" && Number.isFinite(quote.usd) ? quote.usd : null,
      change:
        typeof quote?.usd_24h_change === "number" && Number.isFinite(quote.usd_24h_change)
          ? quote.usd_24h_change
          : null,
      decimals,
    };
  });

  if (prices.every(({ price }) => price === null)) {
    throw new Error("Market data is currently unavailable");
  }
  return prices;
}

function formatPrice(value: number | null, decimals: number): string {
  if (value === null) return "—";
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function Ticker() {
  const [items, setItems] = useState<MarketPrice[]>(INITIAL_PRICES);
  const [paused, setPaused] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    let mounted = true;
    let activeController: AbortController | undefined;

    const refresh = async () => {
      activeController?.abort();
      const controller = new AbortController();
      activeController = controller;
      try {
        const prices = await getMarketPrices(controller.signal);
        if (mounted) {
          setItems(prices);
          setUnavailable(false);
        }
      } catch {
        if (mounted && !controller.signal.aborted) {
          setItems(INITIAL_PRICES);
          setUnavailable(true);
        }
      }
    };

    void refresh();
    const interval = window.setInterval(() => void refresh(), REFRESH_INTERVAL_MS);
    return () => {
      mounted = false;
      window.clearInterval(interval);
      activeController?.abort();
    };
  }, []);

  const row = [...items, ...items];
  return (
    <div
      className="relative flex h-9 items-center overflow-hidden border-b border-border bg-background/80 font-mono text-[11px]"
      role="region"
      aria-label="Market prices in US dollars"
    >
      <div
        className="flex w-max animate-ticker gap-8 whitespace-nowrap pl-6"
        style={{ animationPlayState: paused ? "paused" : "running" }}
        aria-hidden="true"
      >
        {row.map((item, index) => (
          <span key={`${item.symbol}-${index}`} className="flex items-center gap-2">
            <span className="text-muted-foreground">{item.symbol}</span>
            <span className="text-foreground">{formatPrice(item.price, item.decimals)}</span>
            {item.change !== null && (
              <span className={item.change >= 0 ? "text-up" : "text-down"}>
                {item.change >= 0 ? "+" : ""}
                {item.change.toFixed(2)}%
              </span>
            )}
          </span>
        ))}
      </div>
      <span className="sr-only" role="status" aria-live="polite">
        {unavailable ? "Market prices unavailable. Retrying." : ""}
      </span>
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? "Resume scrolling prices" : "Pause scrolling prices"}
        className="absolute right-0 z-10 flex h-full items-center border-l border-border bg-background px-3 text-muted-foreground hover:text-foreground"
      >
        {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
      </button>
    </div>
  );
}
