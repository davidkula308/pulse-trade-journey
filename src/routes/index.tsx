import { Link, createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Check,
  Clock,
  Cpu,
  Download,
  FlaskConical,
  Globe,
  Layers,
  Monitor,
  Shield,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";

import { DemoSignUpDialog } from "@/components/site/DemoSignUpDialog";
import { HeroCandles } from "@/components/site/HeroCandles";
import { PageShell, SectionLabel } from "@/components/site/PageShell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Scalper Sim — Micro-reversal scalping, simulated (demo)" },
      { name: "description", content: "Demo site for an automated micro-reversal scalping engine. Try the browser simulator — no real trading, payments or downloads." },
      { property: "og:title", content: "Scalper Sim — Micro-reversal scalping, simulated" },
      { property: "og:description", content: "A demo product site with a live browser simulator. Nothing here is real trading." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const STATS = [
  ["Avg Trade Duration", "4–12s"],
  ["Supported Platforms", "MT4 · MT5 · cTrader"],
  ["Risk Control", "Per-Order SL/TP"],
  ["Operation", "24/5 Simulated"],
] as const;

const SCALP_STEPS = [
  ["Turn spotted", "A micro pull-back meets the detection threshold."],
  ["Order placed", "Entry fires in milliseconds with TP and SL set."],
  ["Target reached", "Position closes the instant TP or SL is hit."],
  ["Rest and repeat", "Cooldown timer runs, then the engine scans again."],
] as const;

const FEATURES = [
  { icon: TrendingUp, title: "Reversal Detection", text: "Continuously watches selected instruments for short pull-backs and turns. Acts on them in seconds, not minutes." },
  { icon: Clock, title: "Trades Every Few Seconds", text: "Cadence is yours to tune. Cooldown sets the pause between setups. Max setups and orders per setup cap open exposure." },
  { icon: Shield, title: "Defined Risk on Every Order", text: "Every order carries a take-profit and stop-loss at your chosen distance. Stopping the engine closes all positions it manages." },
  { icon: Cpu, title: "Pattern Engine", text: "In this demo the 'engine' is a simple rule that fades the last short move on a random-walk price. It shows the flow, not an edge." },
  { icon: BarChart3, title: "Full Trade History", text: "Every open and closed simulated position is logged with ticks, PnL and reason codes, right in the simulator." },
  { icon: Layers, title: "Multi-Platform Look", text: "Pick MT4, MT5 or cTrader in the demo sign-in to see the flow. No platform is actually connected." },
] as const;

const LIFECYCLE = [
  ["Scan", "Watches the instruments you selected, continuously, while the engine is on.", "Markets"],
  ["Detect", "Spots a short-lived pull-back or turn in price, the small reversals scalping lives on.", "Strategy"],
  ["Enter", "Opens a setup within seconds, split into one or more orders at your base lot size.", "Base lot · Orders per setup"],
  ["Protect", "Every order gets a take-profit and a stop-loss at the same fixed distance from entry.", "TP distance · SL distance"],
  ["Exit", "When TP or SL is hit, the trade closes automatically.", "Auto-close"],
  ["Cooldown", "Engine pauses for your cooldown interval before the next setup scan begins.", "Cooldown timer"],
] as const;

function Home() {
  const [signUp, setSignUp] = useState<{ open: boolean; where?: string }>({ open: false });
  const openSignUp = (where?: string) => setSignUp(where ? { open: true, where } : { open: true });

  return (
    <PageShell>
      {/* Hero */}
      <section className="relative overflow-hidden grid-bg">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
        <HeroCandles />
        <div className="relative mx-auto flex min-h-[calc(100vh-8rem)] max-w-3xl flex-col justify-center px-4 py-24 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-raised/80 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-warn animate-pulse-dot" />
              Simulated engine · MT4 · MT5 · cTrader
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-warn px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-warn-foreground">
              <FlaskConical className="h-3 w-3" /> Demo — not real
            </span>
          </div>
          <h1 className="mt-6 text-5xl font-black leading-[1.02] tracking-tight sm:text-7xl">
            Micro-reversals,
            <br />
            fully automated.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            The engine scans for short-lived price turns every few seconds. Set your lot size, pip distance and exposure cap — then watch it handle every entry and exit in the browser simulator.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/simulator" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_40px_-8px_var(--color-primary)] transition hover:brightness-110">
              <Activity className="h-4 w-4" /> Launch Simulator <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/" hash="download" className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-semibold text-primary transition hover:bg-accent">
              <Download className="h-4 w-4" /> Download App
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-2 overflow-hidden rounded-xl border border-border bg-raised/80 backdrop-blur sm:grid-cols-4">
            {STATS.map(([k, v], i) => (
              <div key={k} className={`p-4 ${i > 0 ? "sm:border-l" : ""} ${i % 2 === 1 ? "border-l" : ""} ${i > 1 ? "border-t sm:border-t-0" : ""} border-border`}>
                <div className="font-mono text-[10px] uppercase tracking-widest text-hint">{k}</div>
                <div className="mt-1.5 font-bold">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engine logic */}
      <section className="border-t border-border bg-raised px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <SectionLabel>Engine Logic</SectionLabel>
          <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">The shape of one scalp.</h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Every simulated order follows this exact cycle, from the moment a reversal registers to the moment cooldown ends.
          </p>
          <ScalpIllustration />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SCALP_STEPS.map(([t, d], i) => (
              <div key={t} className="rounded-xl border border-border bg-background p-5">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/15 font-mono text-xs font-bold text-primary">{i + 1}</div>
                <h3 className="mt-3 font-bold">{t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionLabel>Get Started</SectionLabel>
          <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
            Live in the simulator
            <br />
            in four moves.
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">Everything here is a walkthrough of the demo. Nothing is installed, bought or connected.</p>
          <ol className="mt-12 divide-y divide-border border-y border-border">
            <Step n="01" title="Download the app" text="In the real-product mock-up you'd install on Windows, macOS, iPhone or Android. In this demo, downloads are switched off." link={<Link to="/" hash="download">Go to downloads →</Link>} />
            <Step n="02" title="Get a demo key" text="Walk through the checkout screens. No coin, wallet or payment is involved — you get a made-up demo key." link={<Link to="/checkout">Open demo checkout →</Link>} />
            <Step n="03" title="Sign in" text="The demo sign-in shows the broker, platform and server steps with locked placeholder values. Real details are never asked for." link={<Link to="/sign-in-guide">Sign-in guide →</Link>} />
            <Step n="04" title="Configure and start" text="Set base lot size, take-profit distance, stop-loss and max setups. Hit Save, flip the engine on and watch simulated positions." link={<Link to="/settings-overview">Settings overview →</Link>} />
          </ol>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-28 border-t border-border bg-raised px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionLabel>Why choose us</SectionLabel>
          <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
            Built for the gaps
            <br />
            between candlesticks.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            Most bots chase trends. This one waits for the micro-turn: the brief hesitation before price snaps back. The simulator shows how that idea plays out — on made-up prices.
          </p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-border bg-background p-6 transition hover:border-primary/40">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="mt-5 font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategy / lifecycle */}
      <section id="strategy" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionLabel>Trade Lifecycle</SectionLabel>
          <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
            What happens inside
            <br />
            every single trade.
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">Six repeating phases. Your parameters define the size, timing and exit distance. The simulator runs the cycle.</p>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {LIFECYCLE.map(([t, d, tag], i) => (
              <div key={t} className="bg-background p-6">
                <div className="font-mono text-3xl font-bold text-primary/40">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="mt-3 text-lg font-bold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
                <span className="mt-4 inline-block rounded-md border border-border bg-raised px-2 py-1 font-mono text-[11px] text-hint">{tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-28 border-t border-border bg-raised px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <SectionLabel>Pricing</SectionLabel>
          <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">One price. No clock ticking.</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">This pricing card is part of the design demo. Nothing can be bought here and no payment is ever requested.</p>
          <div className="relative mx-auto mt-12 max-w-md overflow-hidden rounded-2xl border border-primary/40 bg-background p-8 text-left shadow-[0_0_80px_-30px_var(--color-primary)] watermark">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Pro</h3>
              <span className="rounded-md bg-warn px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-warn-foreground">Demo price</span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">The full simulated engine.</p>
            <div className="mt-6 flex items-end gap-1">
              <span className="text-2xl font-bold text-muted-foreground line-through decoration-warn decoration-2">£500</span>
              <span className="ml-2 text-5xl font-black">£0</span>
              <span className="mb-1.5 ml-1 text-sm text-muted-foreground">in demo</span>
            </div>
            <ul className="mt-6 space-y-2.5 text-sm">
              {["3 simulated accounts", "MT4 · MT5 · cTrader look", "Reversal scoring (simplified)", "Multi-instrument scanning", "Full simulated trade history", "Works offline in your browser"].map((f) => (
                <li key={f} className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-primary" /> {f}
                </li>
              ))}
            </ul>
            <Link to="/checkout" className="mt-8 flex h-11 items-center justify-center rounded-lg bg-primary font-semibold text-primary-foreground transition hover:brightness-110">
              Get Demo Key
            </Link>
          </div>
          <p className="mt-8 font-mono text-xs text-hint">Demo only · No payments accepted · No real license is issued</p>
        </div>
      </section>

      {/* Download */}
      <section id="download" className="scroll-mt-28 px-4 py-24 grid-bg sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <SectionLabel>Free Download</SectionLabel>
          <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
            Every platform.
            <br />
            Nothing to install in the demo.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            App downloads are disabled on this demo site. Use the web simulator on any device instead.
          </p>
          <div className="mt-12 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
            <DownloadCard icon={Monitor} title="Windows & macOS" lines={["Windows 10 (64-bit) or later", "macOS 12 Monterey or later"]} action="Sign up" onClick={() => openSignUp("Windows")} />
            <DownloadCard
              icon={Smartphone}
              title="Android"
              lines={["Android 8.0 or later"]}
              action="Download for Android"
              disabled
              onClick={() => toast("Downloads are disabled in this demo", { description: "No app files are offered here. Try the web simulator instead." })}
            />
            <DownloadCard icon={Smartphone} title="iOS" lines={["iOS 16 or later"]} action="Sign up" onClick={() => openSignUp("iOS")} />
            <DownloadCard icon={Globe} title="Web Terminal" lines={["No install required.", "Runs the simulator in your browser."]} action="Sign up" onClick={() => openSignUp("Web")} />
          </div>
        </div>
      </section>

      <DemoSignUpDialog open={signUp.open} onOpenChange={(open) => setSignUp((s) => ({ ...s, open }))} {...(signUp.where ? { initialWhere: signUp.where } : {})} key={signUp.where ?? "none"} />
    </PageShell>
  );
}

function Step({ n, title, text, link }: { n: string; title: string; text: string; link: ReactNode }) {
  return (
    <li className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 py-7 sm:grid-cols-[4rem_minmax(0,1fr)_auto]">
      <span className="font-mono text-2xl font-bold text-primary/70">{n}</span>
      <div className="min-w-0">
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="mt-1 max-w-lg text-sm text-muted-foreground">{text}</p>
        <div className="mt-3 font-mono text-xs text-primary hover:underline">{link}</div>
      </div>
      <span className="hidden h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground sm:flex">→</span>
    </li>
  );
}

function DownloadCard({ icon: Icon, title, lines, action, onClick, disabled }: { icon: typeof Monitor; title: string; lines: string[]; action: string; onClick: () => void; disabled?: boolean }) {
  return (
    <div className="flex flex-col rounded-2xl border border-border bg-raised p-6">
      <Icon className="h-6 w-6 text-primary" />
      <h3 className="mt-4 font-bold">{title}</h3>
      <div className="mt-2 flex-1 space-y-1 text-xs text-muted-foreground">
        {lines.map((l) => (
          <p key={l}>{l}</p>
        ))}
      </div>
      <button
        type="button"
        onClick={onClick}
        className={`mt-6 h-10 rounded-lg text-sm font-semibold transition ${disabled ? "border border-dashed border-input text-hint" : "bg-primary text-primary-foreground hover:brightness-110"}`}
      >
        {action}
        {disabled ? " (disabled)" : ""}
      </button>
    </div>
  );
}

function ScalpIllustration() {
  return (
    <div className="relative mt-10 overflow-hidden rounded-2xl border border-border bg-background p-6">
      <svg viewBox="0 0 600 200" className="h-52 w-full" role="img" aria-label="Scalp illustration">
        <line x1="0" x2="600" y1="40" y2="40" className="stroke-up" strokeDasharray="6 6" />
        <line x1="0" x2="600" y1="100" y2="100" className="stroke-primary" strokeDasharray="2 4" />
        <line x1="0" x2="600" y1="160" y2="160" className="stroke-down" strokeDasharray="6 6" />
        <text x="8" y="32" className="fill-up font-mono text-[11px]">Take profit +12 pips</text>
        <text x="8" y="92" className="fill-primary font-mono text-[11px]">Entry</text>
        <text x="8" y="178" className="fill-down font-mono text-[11px]">Stop loss −12 pips</text>
        <polyline
          points="40,70 90,85 130,95 170,120 200,128 230,112 250,100 290,85 330,72 370,60 410,48 440,40"
          fill="none"
          className="stroke-foreground"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="250" cy="100" r="6" className="fill-primary" />
        <circle cx="440" cy="40" r="6" className="fill-up" />
      </svg>
      <span className="absolute right-4 top-4 rounded bg-warn/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-warn">Illustration</span>
    </div>
  );
}
