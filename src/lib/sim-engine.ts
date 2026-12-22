/**
 * Demo scalping simulator. Everything here is make-believe: prices are a random walk,
 * orders never leave the browser and no broker is contacted.
 */
export type SymbolSpec = {
  symbol: string;
  start: number;
  pip: number;
  /** Simulated account currency value of one pip for one standard lot. */
  pipValue: number;
  volatility: number;
  decimals: number;
};

export const SIM_SYMBOLS: SymbolSpec[] = [
  { symbol: "EURUSD", start: 1.0842, pip: 0.0001, pipValue: 10, volatility: 0.6, decimals: 5 },
  { symbol: "GBPUSD", start: 1.2715, pip: 0.0001, pipValue: 10, volatility: 0.7, decimals: 5 },
  { symbol: "USDJPY", start: 151.42, pip: 0.01, pipValue: 6.6, volatility: 0.7, decimals: 3 },
  { symbol: "XAUUSD", start: 3577.5, pip: 0.1, pipValue: 10, volatility: 0.9, decimals: 2 },
  { symbol: "BTCUSD", start: 45297, pip: 1, pipValue: 1, volatility: 1.1, decimals: 1 },
];

export type SimSettings = {
  baseBalance: number;
  lotSize: number;
  positionsPerSetup: number;
  maxOpenSetups: number;
  tpPips: number;
  slPips: number;
  cooldownTicks: number;
  symbols: string[];
};

export const DEFAULT_SETTINGS: SimSettings = {
  baseBalance: 10000,
  lotSize: 0.1,
  positionsPerSetup: 2,
  maxOpenSetups: 3,
  tpPips: 12,
  slPips: 12,
  cooldownTicks: 4,
  symbols: ["EURUSD", "XAUUSD"],
};

export type Side = "buy" | "sell";

export type Position = {
  id: number;
  setupId: number;
  symbol: string;
  side: Side;
  lot: number;
  entry: number;
  tp: number;
  sl: number;
  openedAt: number;
};

export type ClosedTrade = Position & {
  exit: number;
  closedAt: number;
  pnl: number;
  reason: "TP" | "SL" | "STOP";
};

export type EngineStatus = "on" | "paused" | "off";

export type SimState = {
  tick: number;
  prices: Record<string, number>;
  history: Record<string, number[]>;
  positions: Position[];
  closed: ClosedTrade[];
  realized: number;
  cooldown: number;
  nextId: number;
  nextSetup: number;
  symbolCursor: number;
};

export function getSpec(symbol: string): SymbolSpec {
  return SIM_SYMBOLS.find((s) => s.symbol === symbol) ?? (SIM_SYMBOLS[0] as SymbolSpec);
}

export function createState(): SimState {
  const prices: Record<string, number> = {};
  const history: Record<string, number[]> = {};
  for (const s of SIM_SYMBOLS) {
    prices[s.symbol] = s.start;
    history[s.symbol] = [s.start];
  }
  return {
    tick: 0,
    prices,
    history,
    positions: [],
    closed: [],
    realized: 0,
    cooldown: 0,
    nextId: 1,
    nextSetup: 1,
    symbolCursor: 0,
  };
}

/** Profit or loss of a position at a given price, in simulated account currency. */
export function positionPnl(p: Pick<Position, "symbol" | "side" | "lot" | "entry">, price: number): number {
  const spec = getSpec(p.symbol);
  const pips = (price - p.entry) / spec.pip;
  const dir = p.side === "buy" ? 1 : -1;
  return round2(pips * dir * spec.pipValue * p.lot);
}

/** Take-profit and stop-loss prices for an entry, a fixed pip distance each side. */
export function levelsFor(symbol: string, side: Side, entry: number, tpPips: number, slPips: number) {
  const { pip } = getSpec(symbol);
  const dir = side === "buy" ? 1 : -1;
  return { tp: entry + dir * tpPips * pip, sl: entry - dir * slPips * pip };
}

/** Whether a position hits TP or SL at this price. */
export function exitReason(p: Position, price: number): "TP" | "SL" | null {
  if (p.side === "buy") {
    if (price >= p.tp) return "TP";
    if (price <= p.sl) return "SL";
  } else {
    if (price <= p.tp) return "TP";
    if (price >= p.sl) return "SL";
  }
  return null;
}

export function openSetupCount(positions: Position[]): number {
  return new Set(positions.map((p) => p.setupId)).size;
}

function round2(n: number) {
  return Math.round(n * 100) / 100;
}

const HISTORY_LEN = 120;

/** Advance the simulation by one tick. Pure: randomness is injected. */
export function step(state: SimState, settings: SimSettings, status: EngineStatus, rnd: () => number): SimState {
  const tick = state.tick + 1;
  const prices = { ...state.prices };
  const history = { ...state.history };
  for (const s of SIM_SYMBOLS) {
    const prev = prices[s.symbol] ?? s.start;
    const move = (rnd() - 0.5) * 2 * s.volatility * 4 * s.pip;
    const next = prev + move;
    prices[s.symbol] = next;
    const h = history[s.symbol] ?? [];
    history[s.symbol] = [...h, next].slice(-HISTORY_LEN);
  }

  let positions = state.positions;
  let closed = state.closed;
  let realized = state.realized;

  const stillOpen: Position[] = [];
  const newlyClosed: ClosedTrade[] = [];
  for (const p of positions) {
    const price = prices[p.symbol] ?? p.entry;
    const reason = exitReason(p, price);
    if (reason) {
      const exit = reason === "TP" ? p.tp : p.sl;
      const pnl = positionPnl(p, exit);
      newlyClosed.push({ ...p, exit, closedAt: tick, pnl, reason });
      realized = round2(realized + pnl);
    } else {
      stillOpen.push(p);
    }
  }
  positions = stillOpen;
  if (newlyClosed.length) closed = [...newlyClosed.reverse(), ...closed].slice(0, 200);

  let { cooldown, nextId, nextSetup, symbolCursor } = state;
  if (cooldown > 0) cooldown -= 1;

  const chosen = settings.symbols.length ? settings.symbols : [SIM_SYMBOLS[0]?.symbol ?? "EURUSD"];
  if (status === "on" && cooldown === 0 && openSetupCount(positions) < settings.maxOpenSetups && rnd() < 0.55) {
    const symbol = chosen[symbolCursor % chosen.length] ?? "EURUSD";
    symbolCursor += 1;
    const h = history[symbol] ?? [];
    const last = h[h.length - 1] ?? 0;
    const before = h[Math.max(0, h.length - 4)] ?? last;
    // "Micro-reversal": fade the last short move.
    const side: Side = last < before ? "buy" : "sell";
    const entry = last;
    const { tp, sl } = levelsFor(symbol, side, entry, settings.tpPips, settings.slPips);
    const fresh: Position[] = [];
    for (let i = 0; i < settings.positionsPerSetup; i++) {
      fresh.push({ id: nextId++, setupId: nextSetup, symbol, side, lot: settings.lotSize, entry, tp, sl, openedAt: tick });
    }
    nextSetup += 1;
    positions = [...positions, ...fresh];
    cooldown = settings.cooldownTicks;
  }

  return { tick, prices, history, positions, closed, realized, cooldown, nextId, nextSetup, symbolCursor };
}

/** Stopping the engine closes every position it manages at the current price. */
export function closeAll(state: SimState): SimState {
  let realized = state.realized;
  const now: ClosedTrade[] = state.positions.map((p) => {
    const exit = state.prices[p.symbol] ?? p.entry;
    const pnl = positionPnl(p, exit);
    realized = round2(realized + pnl);
    return { ...p, exit, closedAt: state.tick, pnl, reason: "STOP" as const };
  });
  return { ...state, positions: [], closed: [...now, ...state.closed].slice(0, 200), realized };
}

export function floatingPnl(state: SimState): number {
  return round2(state.positions.reduce((sum, p) => sum + positionPnl(p, state.prices[p.symbol] ?? p.entry), 0));
}
