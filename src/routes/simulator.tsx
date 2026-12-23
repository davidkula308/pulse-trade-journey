import { createFileRoute } from "@tanstack/react-router";
import { Activity, Download, Pause, Play, Power, RotateCcw, Settings2, SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";

import { PriceChart } from "@/components/sim/PriceChart";
import { PageShell } from "@/components/site/PageShell";
import { FOREX_PAIR_OPTIONS, FOREX_STRATEGY_OPTIONS } from "@/lib/trading-options";
import {
  DEFAULT_SETTINGS,
  SIM_SYMBOLS,
  closeAll,
  createState,
  floatingPnl,
  getSpec,
  openSetupCount,
  positionPnl,
  step,
  type EngineStatus,
  type SimSettings,
  type SimState,
} from "@/lib/sim-engine";

export const Route = createFileRoute("/simulator")({
  head: () => ({
    meta: [
      { title: "Trading dashboard — FluxBot" },
      { name: "description", content: "Virtual trading dashboard. Price movements and positions are generated in this browser; no broker is connected and no live orders are placed." },
      { property: "og:title", content: "FluxBot — Trading dashboard" },
      { property: "og:description", content: "Virtual balance and generated price movements." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SimulatorPage,
});

const SETTINGS_KEY = "flaxbot-settings";
const SPEEDS = [1, 2, 4] as const;
const DASHBOARD_TABS = [
  { id: "settings", label: "Strategy settings", icon: Settings2 },
  { id: "position", label: "Position control", icon: SlidersHorizontal },
  { id: "overview", label: "Live overview", icon: Activity },
] as const;
type DashboardTab = (typeof DASHBOARD_TABS)[number]["id"];

const money = (n: number) => `${n < 0 ? "−" : ""}$${Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function SimulatorPage() {
  const [sim, setSim] = useState<SimState>(createState);
  const [status, setStatus] = useState<EngineStatus>("off");
  const [settings, setSettings] = useState<SimSettings>(DEFAULT_SETTINGS);
  const [draft, setDraft] = useState<SimSettings>(DEFAULT_SETTINGS);
  const [speed, setSpeed] = useState<(typeof SPEEDS)[number]>(1);
  const [view, setView] = useState<string>("EURUSD");
  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [selectedPair, setSelectedPair] = useState<(typeof FOREX_PAIR_OPTIONS)[number]>("EURUSD");
  const [selectedStrategy, setSelectedStrategy] = useState(FOREX_STRATEGY_OPTIONS[0]?.name ?? "MACD Crossover");
  const settingsRef = useRef(settings);
  const statusRef = useRef(status);
  settingsRef.current = settings;
  statusRef.current = status;

  useEffect(() => {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return;
    try {
      const parsed = { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<SimSettings>) };
      setSettings(parsed);
      setDraft(parsed);
      if (parsed.symbols[0]) setSelectedPair(parsed.symbols[0] as (typeof FOREX_PAIR_OPTIONS)[number]);
    } catch {
      window.localStorage.removeItem(SETTINGS_KEY);
    }
  }, []);

  // Prices always move; the engine only trades while on.
  useEffect(() => {
    const id = window.setInterval(() => {
      setSim((s) => step(s, settingsRef.current, statusRef.current, Math.random));
    }, 800 / speed);
    return () => window.clearInterval(id);
  }, [speed]);

  const floating = floatingPnl(sim);
  const balance = settings.baseBalance + sim.realized;
  const equity = balance + floating;
  const wins = sim.closed.filter((t) => t.pnl > 0).length;
  const winRate = sim.closed.length ? Math.round((wins / sim.closed.length) * 100) : 0;
  const dirty = JSON.stringify(draft) !== JSON.stringify(settings);
  const spec = getSpec(view);
  const viewPositions = useMemo(() => sim.positions.filter((p) => p.symbol === view), [sim.positions, view]);

  const setEngine = (next: EngineStatus) => {
    if (next === "off") setSim((s) => closeAll(s));
    setStatus(next);
  };

  const restart = () => {
    setSim(createState());
    setStatus("off");
    toast("Dashboard reset", { description: "Virtual balance and history cleared." });
  };

  const save = () => {
    const clean: SimSettings = {
      baseBalance: clamp(draft.baseBalance, 100, 10_000_000),
      lotSize: clamp(draft.lotSize, 0.01, 100),
      positionsPerSetup: Math.round(clamp(draft.positionsPerSetup, 1, 10)),
      maxOpenSetups: Math.round(clamp(draft.maxOpenSetups, 1, 20)),
      tpPips: clamp(draft.tpPips, 1, 500),
      slPips: clamp(draft.slPips, 1, 500),
      cooldownTicks: Math.round(clamp(draft.cooldownTicks, 0, 100)),
      symbols: activeTab === "position" ? [selectedPair] : (draft.symbols.length ? draft.symbols : ["EURUSD"]),
    };
    setSettings(clean);
    setDraft(clean);
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(clean));
    toast.success("Configuration saved", { description: "The dashboard uses the new values straight away." });
  };

  const exportCsv = () => {
    if (!sim.closed.length) {
      toast("No closed trades yet", { description: "Turn the engine on and let it run a little first." });
      return;
    }
    const rows = [
      "id,setup,symbol,side,lot,entry,exit,tp,sl,opened_tick,closed_tick,pnl,reason",
      ...sim.closed.map((t) => [t.id, t.setupId, t.symbol, t.side, t.lot, t.entry, t.exit, t.tp, t.sl, t.openedAt, t.closedAt, t.pnl, t.reason].join(",")),
    ];
    const blob = new Blob([`# VIRTUAL DATA GENERATED IN BROWSER; NOT BROKER TRADES\n${rows.join("\n")}`], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "fluxbot-history.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <PageShell>
      <div className="relative mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <nav className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" aria-label="Dashboard sections">
          {DASHBOARD_TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              aria-current={activeTab === id ? "page" : undefined}
              className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border px-4 text-sm font-semibold transition ${activeTab === id ? "border-primary/50 bg-primary/10 text-primary" : "border-border bg-raised text-muted-foreground hover:text-foreground"}`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </button>
          ))}
        </nav>

        {/* Position controls */}
        {activeTab === "position" && (
          <section className="space-y-5 rounded-2xl border border-border bg-raised p-4 sm:p-5">
            <div>
              <h2 className="text-lg font-bold">Controls</h2>
              <p className="mt-1 text-sm text-muted-foreground">Manage the browser-only simulation and choose its trading pairs.</p>
            </div>
            <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className={`h-2.5 w-2.5 rounded-full ${status === "on" ? "bg-up animate-pulse-dot" : status === "paused" ? "bg-warn" : "bg-hint"}`} />
            <div>
              <div className="text-xs text-muted-foreground">Engine status</div>
              <div className="font-bold capitalize" data-testid="engine-status">{status === "on" ? "Running" : status === "paused" ? "Paused" : "Off"}</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 sm:ml-6">
            <CtrlButton active={status === "on"} onClick={() => setEngine("on")} icon={<Play className="h-4 w-4" />} label="On" />
            <CtrlButton active={status === "paused"} onClick={() => setEngine("paused")} icon={<Pause className="h-4 w-4" />} label="Pause" disabled={status === "off"} />
            <CtrlButton active={status === "off"} onClick={() => setEngine("off")} icon={<Power className="h-4 w-4" />} label="Off" />
            <CtrlButton onClick={restart} icon={<RotateCcw className="h-4 w-4" />} label="Restart" />
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-border p-1 sm:ml-auto" role="group" aria-label="Price update speed">
            {SPEEDS.map((s) => (
              <button key={s} type="button" onClick={() => setSpeed(s)} aria-pressed={speed === s} className={`rounded-md px-2.5 py-1 font-mono text-xs ${speed === s ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                {s}×
              </button>
            ))}
          </div>
        </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <h3 className="mb-2 text-sm font-semibold">Pair</h3>
                <div className="flex flex-wrap gap-2">
                  {SIM_SYMBOLS.map((symbol) => {
                    const selected = draft.symbols.includes(symbol.symbol);
                    return (
                      <button
                        key={symbol.symbol}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          if (selected && draft.symbols.length === 1) {
                            toast("At least one pair stays chosen");
                            return;
                          }
                          setDraft({ ...draft, symbols: selected ? draft.symbols.filter((item) => item !== symbol.symbol) : [...draft.symbols, symbol.symbol] });
                          setView(symbol.symbol);
                        }}
                        className={`rounded-lg border px-3 py-2 font-mono text-xs transition ${selected ? "border-primary bg-primary/15 text-primary" : "border-input text-muted-foreground hover:text-foreground"}`}
                      >
                        {symbol.symbol}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <label className="block space-y-1.5 text-sm font-semibold">
                  Strategy
                  <select
                    value={selectedStrategy}
                    onChange={(event) => setSelectedStrategy(event.target.value)}
                    className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-hidden focus:border-primary"
                  >
                    {FOREX_STRATEGY_OPTIONS.map((strategy) => (
                      <option key={strategy.name} value={strategy.name}>{strategy.name}</option>
                    ))}
                  </select>
                </label>
                {FOREX_STRATEGY_OPTIONS.find((strategy) => strategy.name === selectedStrategy) && (
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    {FOREX_STRATEGY_OPTIONS.find((strategy) => strategy.name === selectedStrategy)?.advantage}
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <NumField label="Lot size" value={draft.lotSize} step={0.01} onChange={(value) => setDraft({ ...draft, lotSize: value })} />
              <NumField label="Positions per setup" value={draft.positionsPerSetup} step={1} onChange={(value) => setDraft({ ...draft, positionsPerSetup: value })} />
              <NumField label="Take profit (pips)" value={draft.tpPips} step={1} onChange={(value) => setDraft({ ...draft, tpPips: value })} />
              <NumField label="Stop loss (pips)" value={draft.slPips} step={1} onChange={(value) => setDraft({ ...draft, slPips: value })} />
            </div>
            <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted-foreground">Changes apply when saved. All orders and prices are simulated in this browser.</p>
              <div className="flex gap-2">
                <button type="button" onClick={save} disabled={!dirty} className="h-10 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40">Save controls</button>
                <button type="button" onClick={() => setDraft(settings)} disabled={!dirty} className="h-10 rounded-lg border border-border px-4 text-sm text-muted-foreground transition hover:text-foreground disabled:opacity-40">Discard</button>
              </div>
            </div>
          </section>
        )}

        {/* Stats */}
        {activeTab === "overview" && <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          <Stat label="Virtual balance" value={money(balance)} />
          <Stat label="Virtual equity" value={money(equity)} />
          <Stat label="Floating P&L" value={money(floating)} tone={floating} />
          <Stat label="Realized P&L" value={money(sim.realized)} tone={sim.realized} />
          <Stat label="Open setups" value={`${openSetupCount(sim.positions)} / ${settings.maxOpenSetups}`} />
          <Stat label="Win rate" value={`${winRate}% (${sim.closed.length})`} />
        </div>}

        <div className="space-y-6">
          {activeTab === "overview" && <div className="space-y-6">
            {/* Chart */}
            <div className="relative overflow-hidden rounded-2xl border border-border bg-raised">
              <div className="flex flex-wrap items-center gap-1 border-b border-border p-2">
                {SIM_SYMBOLS.map((s) => (
                  <button key={s.symbol} type="button" onClick={() => setView(s.symbol)} aria-pressed={view === s.symbol} className={`rounded-md px-3 py-1.5 font-mono text-xs ${view === s.symbol ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"}`}>
                    {s.symbol}
                    {settings.symbols.includes(s.symbol) && <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-up align-middle" />}
                  </button>
                ))}
                <span className="ml-auto pr-2 font-mono text-[10px] uppercase tracking-widest text-warn">Generated feed</span>
              </div>
              <div className="p-3">
                <PriceChart history={sim.history[view] ?? []} positions={viewPositions} decimals={spec.decimals} />
              </div>
            </div>

            {/* Open positions */}
            <Panel title={`Open trades (${sim.positions.length})`}>
              {sim.positions.length === 0 ? (
                <Empty text={status === "on" ? "Scanning generated prices for a setup…" : "Turn on the engine to view generated positions."} />
              ) : (
                <Table head={["#", "Symbol", "Side", "Lot", "Entry", "TP", "SL", "P&L"]}>
                  {sim.positions.map((p) => {
                    const sp = getSpec(p.symbol);
                    const pnl = positionPnl(p, sim.prices[p.symbol] ?? p.entry);
                    return (
                      <tr key={p.id}>
                        <td>{p.id}</td>
                        <td>{p.symbol}</td>
                        <td className={p.side === "buy" ? "text-up" : "text-down"}>{p.side.toUpperCase()}</td>
                        <td>{p.lot}</td>
                        <td>{p.entry.toFixed(sp.decimals)}</td>
                        <td>{p.tp.toFixed(sp.decimals)}</td>
                        <td>{p.sl.toFixed(sp.decimals)}</td>
                        <td className={pnl >= 0 ? "text-up" : "text-down"}>{money(pnl)}</td>
                      </tr>
                    );
                  })}
                </Table>
              )}
            </Panel>

            <Panel title="Bot log">
              <div className="flex items-start gap-3 px-4 py-4">
                <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${status === "on" ? "bg-up animate-pulse-dot" : status === "paused" ? "bg-warn" : "bg-hint"}`} />
                <div>
                  <p className="font-mono text-sm">
                    {status === "on" ? `Scanning generated prices · tick ${sim.tick}` : status === "paused" ? "Simulation paused." : "Waiting to start…"}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">Browser-generated demo activity only; no broker is connected.</p>
                </div>
              </div>
            </Panel>

            {/* History */}
            <Panel
              title={`Trade history (${sim.closed.length})`}
              action={
                <button type="button" onClick={exportCsv} className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground">
                  <Download className="h-3.5 w-3.5" /> Export CSV
                </button>
              }
            >
              {sim.closed.length === 0 ? (
                <Empty text="No generated positions to show yet." />
              ) : (
                <div className="max-h-80 overflow-y-auto">
                  <Table head={["#", "Symbol", "Side", "Entry", "Exit", "Reason", "P&L"]}>
                    {sim.closed.slice(0, 60).map((t) => {
                      const sp = getSpec(t.symbol);
                      return (
                        <tr key={`${t.id}-${t.closedAt}`}>
                          <td>{t.id}</td>
                          <td>{t.symbol}</td>
                          <td className={t.side === "buy" ? "text-up" : "text-down"}>{t.side.toUpperCase()}</td>
                          <td>{t.entry.toFixed(sp.decimals)}</td>
                          <td>{t.exit.toFixed(sp.decimals)}</td>
                          <td>
                            <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${t.reason === "TP" ? "bg-up/15 text-up" : t.reason === "SL" ? "bg-down/15 text-down" : "bg-overlay text-muted-foreground"}`}>{t.reason}</span>
                          </td>
                          <td className={t.pnl >= 0 ? "text-up" : "text-down"}>{money(t.pnl)}</td>
                        </tr>
                      );
                    })}
                  </Table>
                </div>
              )}
            </Panel>
          </div>}

          {/* Settings */}
          {activeTab === "settings" && <aside className="mx-auto h-fit w-full max-w-3xl space-y-5 rounded-2xl border border-border bg-raised p-5 lg:sticky lg:top-28">
            <div>
              <h2 className="font-bold">Configuration</h2>
              <p className="text-xs text-muted-foreground">Changes apply after Save Configuration.</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <NumField label="Base balance ($)" value={draft.baseBalance} step={100} onChange={(v) => setDraft({ ...draft, baseBalance: v })} />
              <NumField label="Lot size" value={draft.lotSize} step={0.01} onChange={(v) => setDraft({ ...draft, lotSize: v })} />
              <NumField label="Positions per setup" value={draft.positionsPerSetup} step={1} onChange={(v) => setDraft({ ...draft, positionsPerSetup: v })} />
              <NumField label="Max open setups" value={draft.maxOpenSetups} step={1} onChange={(v) => setDraft({ ...draft, maxOpenSetups: v })} />
              <NumField label="Take profit (pips)" value={draft.tpPips} step={1} onChange={(v) => setDraft({ ...draft, tpPips: v })} />
              <NumField label="Stop loss (pips)" value={draft.slPips} step={1} onChange={(v) => setDraft({ ...draft, slPips: v })} />
              <NumField label="Cooldown (ticks)" value={draft.cooldownTicks} step={1} onChange={(v) => setDraft({ ...draft, cooldownTicks: v })} />
            </div>
            <div>
              <div className="mb-2 text-xs font-medium text-muted-foreground">Symbols</div>
              <div className="flex flex-wrap gap-1.5">
                {SIM_SYMBOLS.map((s) => {
                  const on = draft.symbols.includes(s.symbol);
                  return (
                    <button
                      key={s.symbol}
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        if (on && draft.symbols.length === 1) {
                          toast("At least one pair stays chosen");
                          return;
                        }
                        setDraft({ ...draft, symbols: on ? draft.symbols.filter((x) => x !== s.symbol) : [...draft.symbols, s.symbol] });
                      }}
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs transition ${on ? "border-primary bg-primary/15 text-primary" : "border-input text-muted-foreground hover:text-foreground"}`}
                    >
                      {s.symbol}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={save} disabled={!dirty} className="h-10 flex-1 rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40">
                Save Configuration
              </button>
              <button type="button" onClick={() => setDraft(settings)} disabled={!dirty} className="h-10 rounded-lg border border-border px-4 text-sm text-muted-foreground transition hover:text-foreground disabled:opacity-40">
                Discard
              </button>
            </div>
            <p className="rounded-lg bg-overlay/60 p-3 text-[11px] leading-relaxed text-muted-foreground">
              The engine here fades the last short move on random prices. Results are luck, not skill, and say nothing about real markets.
            </p>
          </aside>}
        </div>
      </div>
    </PageShell>
  );
}

function clamp(n: number, lo: number, hi: number) {
  if (!Number.isFinite(n)) return lo;
  return Math.min(hi, Math.max(lo, n));
}

function CtrlButton({ label, icon, onClick, active, disabled }: { label: string; icon: ReactNode; onClick: () => void; active?: boolean; disabled?: boolean }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-pressed={active ?? false} className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-sm font-medium transition disabled:opacity-40 ${active ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>
      {icon} {label}
    </button>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: number }) {
  const color = tone === undefined ? "" : tone > 0 ? "text-up" : tone < 0 ? "text-down" : "";
  return (
    <div className="rounded-xl border border-border bg-raised p-4">
      <div className="font-mono text-[10px] uppercase tracking-widest text-hint">{label}</div>
      <div className={`mt-1 truncate font-mono text-lg font-bold ${color}`}>{value}</div>
    </div>
  );
}

function Panel({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-raised">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <h2 className="text-sm font-bold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Empty({ text }: { text: string }) {
  return <p className="px-4 py-10 text-center text-sm text-muted-foreground">{text}</p>;
}

function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full font-mono text-xs [&_td]:whitespace-nowrap [&_td]:px-4 [&_td]:py-2 [&_tbody_tr]:border-t [&_tbody_tr]:border-border">
        <thead>
          <tr className="text-left text-hint">
            {head.map((h) => (
              <th key={h} className="px-4 py-2 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

function NumField({ label, value, step: inc, onChange }: { label: string; value: number; step: number; onChange: (v: number) => void }) {
  return (
    <label className="space-y-1">
      <span className="block text-[11px] text-muted-foreground">{label}</span>
      <input
        type="number"
        value={Number.isFinite(value) ? value : ""}
        step={inc}
        onChange={(e) => onChange(e.target.valueAsNumber)}
        className="h-9 w-full rounded-lg border border-input bg-background px-2.5 font-mono text-sm outline-hidden focus:border-primary"
      />
    </label>
  );
}
