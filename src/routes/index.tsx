import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  KeyRound,
  BarChart3,
  Check,
  Clock,
  Cpu,
  Download,
  Globe,
  Layers,
  Monitor,
  Shield,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import { HeroCandles } from "@/components/site/HeroCandles";
import { PlatformDownloadDialog } from "@/components/site/PlatformDownloadDialog";
import { PageShell, SectionLabel } from "@/components/site/PageShell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FluxBot — Micro-reversal scalping" },
      { name: "description", content: "Micro-reversal strategy controls, risk settings and license information." },
      { property: "og:title", content: "FluxBot — Micro-reversal scalping" },
      { property: "og:description", content: "Explore FluxBot's micro-reversal strategy and trading interface." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const STATS = [
  ["Target Trade Duration", "4–12s"],
  ["Supported Platforms", "MT4 · MT5 · cTrader"],
  ["Risk Control", "Per-Order SL/TP"],
  ["Strategy", "Micro-reversal"],
] as const;

const SCALP_STEPS = [
  ["Turn spotted", "A brief pull-back meets the configured threshold."],
  ["Order configured", "Take-profit and stop-loss levels are set for an entry."],
  ["Target reached", "A position closes when TP or SL is reached."],
  ["Rest and repeat", "A cooldown runs before the next scan."],
] as const;

const FEATURES = [
  { icon: TrendingUp, title: "Reversal Detection", text: "Identify short pull-backs and turns across selected instruments." },
  { icon: Clock, title: "Trade Cadence Controls", text: "Set cooldown intervals, maximum setups, and orders per setup." },
  { icon: Shield, title: "Defined Risk Levels", text: "Configure take-profit and stop-loss distances for each position." },
  { icon: Cpu, title: "Pattern Engine", text: "Rule-based logic responds to recent short-term price movements." },
  { icon: BarChart3, title: "Trade History", text: "Review positions, P&L, and close reasons in one place." },
  { icon: Layers, title: "Multi-Platform Support", text: "Designed for MT4, MT5, and cTrader workflows." },
] as const;

const LIFECYCLE = [
  ["Scan", "Illustrates how selected instruments could be monitored while an engine is on.", "Markets"],
  ["Detect", "Identifies a short-lived pull-back or turn in price.", "Strategy"],
  ["Enter", "Configures a setup split into one or more positions at your base lot size.", "Base lot · Orders per setup"],
  ["Protect", "Sets take-profit and stop-loss levels at a fixed distance from entry.", "TP distance · SL distance"],
  ["Exit", "Closes a position when TP or SL is reached.", "Auto-close"],
  ["Cooldown", "Pauses for the configured interval before the next setup scan begins.", "Cooldown timer"],
] as const;

function Home() {
  const [downloadOptions, setDownloadOptions] = useState<{
    open: boolean;
    platform: "Windows" | "macOS" | "iOS" | "Web Terminal";
  }>({ open: false, platform: "Windows" });
  const openDownloadOptions = (platform: "Windows" | "macOS" | "iOS" | "Web Terminal") =>
    setDownloadOptions({ open: true, platform });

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
              MT4 · MT5 · cTrader
            </span>
          </div>
          <h1 className="mt-6 text-5xl font-black leading-[1.02] tracking-tight sm:text-7xl">
            Micro-reversals,
            <br />
            built around reversals.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Configure lot size, pip distance, and exposure controls for a short-term reversal strategy.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/checkout" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_40px_-8px_var(--color-primary)] transition hover:brightness-110">
              <KeyRound className="h-4 w-4" /> Get License Key <ArrowRight className="h-4 w-4" />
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
            Each trade follows this cycle, from the moment a reversal registers to the moment the cooldown ends.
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
            Explore the interface
            <br />
            in four moves.
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">Learn about the app, license activation, sign-in, and configuration.</p>
          <ol className="mt-12 divide-y divide-border border-y border-border">
            <Step n="01" title="Explore the app layout" text="Review the planned Windows, macOS, iPhone and Android layouts. App downloads are not enabled." link={<Link to="/" hash="download">View platforms →</Link>} />
            <Step n="02" title="Get a license key" text="Choose a coin and network, then select a delivery channel for your key." link={<Link to="/checkout">Get license key →</Link>} />
            <Step n="03" title="Sign in" text="Learn which broker, platform, and server details are needed for account access." link={<Link to="/sign-in-guide">Sign-in guide →</Link>} />
            <Step n="04" title="Explore settings" text="Adjust lot size, take-profit, stop-loss and setup limits, then inspect virtual positions generated in your browser." link={<Link to="/settings-overview">Settings overview →</Link>} />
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
            The strategy concept waits for a micro-turn: a brief hesitation before price snaps back. Explore the controls and trade lifecycle.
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
          <p className="mt-4 max-w-xl text-muted-foreground">Six repeating phases. Your parameters define position size, timing, and exit distance.</p>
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
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">License activation details are available at checkout.</p>
          <div className="mx-auto mt-12 max-w-md overflow-hidden rounded-2xl border border-primary/40 bg-background p-8 text-left shadow-[0_0_80px_-30px_var(--color-primary)]">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Pro</h3>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">Micro-reversal strategy access.</p>
            <ul className="mt-6 space-y-2.5 text-sm">
              {["3 account profiles", "MT4 · MT5 · cTrader", "Reversal scoring", "Multi-instrument scanning", "Trade history", "Configuration tools"].map((f) => (
                <li key={f} className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-primary" /> {f}
                </li>
              ))}
            </ul>
            <Link to="/checkout" className="mt-8 flex h-11 items-center justify-center rounded-lg bg-primary font-semibold text-primary-foreground transition hover:brightness-110">
              Get License Key
            </Link>
          </div>
        </div>
      </section>

      {/* Download */}
      <section id="download" className="scroll-mt-28 px-4 py-24 grid-bg sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <SectionLabel>Free Download</SectionLabel>
          <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
            Every platform.
            <br />
            Pick your device.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Choose a platform to download the Android app, review desktop and iOS options, or open the web terminal.
          </p>
          <div className="mt-12 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
            <DownloadCard icon={Monitor} title="Windows & macOS" lines={["Windows 10 (64-bit) or later", "macOS 12 Monterey or later"]} action="Sign up" onClick={() => openDownloadOptions("Windows")} />
            <DownloadCard
              icon={Smartphone}
              title="Android"
              lines={["Android 8.0 or later"]}
              action="Download for Android"
              href="/downloads/high-frequency-bot.apk"
            />
            <DownloadCard icon={Smartphone} title="iOS" lines={["iOS 16 or later"]} action="Sign up" onClick={() => openDownloadOptions("iOS")} />
            <DownloadCard icon={Globe} title="Web Terminal" lines={["No install required.", "Runs in your browser."]} action="Sign up" onClick={() => openDownloadOptions("Web Terminal")} />
          </div>
        </div>
      </section>

      <PlatformDownloadDialog
        open={downloadOptions.open}
        onOpenChange={(open) => setDownloadOptions((options) => ({ ...options, open }))}
        initialPlatform={downloadOptions.platform}
      />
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

function DownloadCard({ icon: Icon, title, lines, action, onClick, href }: { icon: typeof Monitor; title: string; lines: string[]; action: string; onClick?: () => void; href?: string }) {
  return (
    <div className="flex flex-col rounded-2xl border border-border bg-raised p-6">
      <Icon className="h-6 w-6 text-primary" />
      <h3 className="mt-4 font-bold">{title}</h3>
      <div className="mt-2 flex-1 space-y-1 text-xs text-muted-foreground">
        {lines.map((l) => (
          <p key={l}>{l}</p>
        ))}
      </div>
      {href ? (
        <a
          href={href}
          download
          aria-label={action}
          title={action}
          className="mt-4 ml-auto inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-primary transition hover:bg-accent"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          className="mt-6 h-10 rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition hover:brightness-110"
        >
          {action}
        </button>
      )}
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
