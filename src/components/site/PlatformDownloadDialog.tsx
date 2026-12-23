import { Activity, ArrowLeft, CheckCircle2, Info, MessageCircle, Settings2, SlidersHorizontal } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { LogoMark } from "@/components/site/Logo";
import { TELEGRAM_SUPPORT_URL } from "@/components/site/TelegramSupport";
import { FOREX_PAIR_OPTIONS, FOREX_STRATEGY_OPTIONS } from "@/lib/trading-options";

type Platform = "Windows" | "macOS" | "iOS" | "Web Terminal";
type Device = Exclude<Platform, "Web Terminal"> | "Android";
type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialPlatform: Platform;
};

const DEVICES: Device[] = ["Windows", "Android", "iOS", "macOS"];
const BROKERS = [
  "4XC",
  "ActivTrades",
  "ACY Securities",
  "Admirals",
  "ADSS",
  "Alchemy Markets",
  "Alpari",
  "AMarkets",
  "Anzo Capital",
  "Assexmarket",
  "ATFX",
  "AUS Global",
  "AvaTrade",
  "Axi",
  "BDSwiss",
  "BlackBull Markets",
  "Blueberry Markets",
  "Capital.com",
  "City Index",
  "CMC Markets",
  "Deriv",
  "Doto",
  "Dukascopy",
  "Easy Markets",
  "Eightcap",
  "Errante",
  "eToro",
  "Exness",
  "FBS Markets Inc.",
  "Fidelity",
  "FOREX.com",
  "FP Markets",
  "Fusion Markets",
  "FXCM",
  "FXGT.com",
  "FXOpen",
  "FxPro",
  "FXTM",
  "Global Prime",
  "GO Markets",
  "Hantec Markets",
  "Headway",
  "HFM",
  "HYCM",
  "IC Markets",
  "IC Trading",
  "IG",
  "InstaForex",
  "Interactive Brokers",
  "IronFX",
  "IUX",
  "JustMarkets",
  "LiteFinance",
  "LMAX",
  "M4Markets",
  "Monex",
  "Moneta Markets",
  "MultiBank Group",
  "Neex",
  "OANDA",
  "Octa",
  "Pepperstone",
  "Plus500",
  "PrimeXBT",
  "PU Prime",
  "Purple Trading",
  "RoboForex",
  "Saxo",
  "Scope Markets",
  "Skilling",
  "Spreadex",
  "STARTRADER",
  "Swissquote",
  "tastyfx",
  "Taurex",
  "ThinkMarkets",
  "Tickmill",
  "TMGM",
  "Trade Nation",
  "Trading 212",
  "Trading.com",
  "Ultima Markets",
  "Valutrades",
  "Vantage",
  "VT Markets",
  "Weltrade",
  "Windsor Brokers",
  "XM",
  "XTB",
  "Zerodha",
  "Other",
];
const TRADING_PLATFORMS = [
  "MetaTrader 5",
  "MetaTrader 4",
  "cTrader",
  "TradingView",
  "DXtrade",
  "Match-Trader",
  "TradeLocker",
  "NinjaTrader",
  "TradeStation",
  "thinkorswim",
  "xStation 5",
  "Deriv X",
  "Deriv cTrader",
  "Sirix",
  "ProRealTime",
  "Sierra Chart",
  "Quantower",
  "MotiveWave",
  "MultiCharts",
  "Tradovate",
  "JForex",
  "ThinkTrader",
  "IRESS",
  "WebTrader",
  "Broker's own app",
];

export function PlatformDownloadDialog({ open, onOpenChange, initialPlatform }: Props) {
  const navigate = useNavigate();
  const [device, setDevice] = useState<Device>(
    initialPlatform === "Web Terminal" ? "Windows" : initialPlatform,
  );
  const [tradingPlatform, setTradingPlatform] = useState("MetaTrader 5");
  const [broker, setBroker] = useState("");
  const [accountId, setAccountId] = useState("");
  const [server, setServer] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const [showInstallGuide, setShowInstallGuide] = useState(true);
  const [signInAttempted, setSignInAttempted] = useState(false);
  const [accessCodeError, setAccessCodeError] = useState("");
  const [activeSection, setActiveSection] = useState<"strategy" | "position" | "overview">("strategy");
  const [selectedPair, setSelectedPair] = useState<(typeof FOREX_PAIR_OPTIONS)[number]>("EURUSD");
  const [selectedStrategy, setSelectedStrategy] = useState(FOREX_STRATEGY_OPTIONS[0]?.name ?? "MACD Crossover");

  useEffect(() => {
    if (!open) return;
    setDevice(initialPlatform === "Web Terminal" ? "Windows" : initialPlatform);
    setTradingPlatform("MetaTrader 5");
    setBroker("");
    setAccountId("");
    setServer("");
    setAccessCode("");
    setShowInstallGuide(true);
    setSignInAttempted(false);
    setAccessCodeError("");
    setActiveSection("strategy");
    setSelectedPair("EURUSD");
    setSelectedStrategy(FOREX_STRATEGY_OPTIONS[0]?.name ?? "MACD Crossover");
  }, [initialPlatform, open]);

  const handleSignIn = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (accessCode.trim() !== "24680") {
      setAccessCodeError("Invalid access code.");
      return;
    }
    setAccessCodeError("");
    setSignInAttempted(true);
    window.open(reviewUrl, "_blank", "noopener,noreferrer");
  };

  const reviewMessage = [
    "FluxBot application for review",
    `Device: ${device}`,
    `Broker: ${broker}`,
    `Trading platform: ${tradingPlatform}`,
    `Broker account ID: ${accountId}`,
    `Broker server: ${server}`,
    `Pair: ${selectedPair}`,
    `Strategy: ${selectedStrategy}`,
  ].join("\n");
  const reviewUrl = `${TELEGRAM_SUPPORT_URL}?text=${encodeURIComponent(reviewMessage)}`;

  const installTitle =
    tradingPlatform === "MetaTrader 4" || tradingPlatform === "MetaTrader 5"
      ? `Install the EA in MT${tradingPlatform.endsWith("4") ? "4" : "5"} first`
      : `Prepare ${tradingPlatform} first`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-xl overflow-y-auto overscroll-contain border-border bg-raised sm:rounded-2xl">
        <DialogHeader className="sticky top-0 z-20 -mx-6 -mt-6 mb-1 border-b border-border bg-raised px-6 pb-4 pt-5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onOpenChange(false);
                void navigate({ to: "/" });
              }}
              aria-label="Back home"
              title="Back home"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <LogoMark className="h-9 w-9" />
            <DialogTitle className="text-xl font-bold">FluxBot</DialogTitle>
            <a
              href={TELEGRAM_SUPPORT_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Contact support on Telegram"
              title="Contact support on Telegram"
              className="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
          {!signInAttempted && (
            <nav className="mt-4 flex gap-2 overflow-x-auto" aria-label="FluxBot sections">
              {([
                ["strategy", "Strategy settings", Settings2],
                ["position", "Position control", SlidersHorizontal],
                ["overview", "Live overview", Activity],
              ] as const).map(([id, label, Icon]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveSection(id)}
                  aria-current={activeSection === id ? "page" : undefined}
                  className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition ${activeSection === id ? "border-primary/50 bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-foreground"}`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}
            </nav>
          )}
        </DialogHeader>

        {signInAttempted ? (
          <div className="space-y-5">
            <div className="rounded-xl border border-primary/40 bg-primary/10 p-4" role="status">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold">Application status</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Our team is reviewing your application. We will contact you when it&apos;s done.
                  </p>
                </div>
              </div>
            </div>
            <a
              href={reviewUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4" /> Send application to review team
            </a>
            <p className="text-center text-xs text-muted-foreground">
              Telegram opened. Tap Send there to submit your application.
            </p>
            <button
              type="button"
              onClick={() => setSignInAttempted(false)}
              className="w-full text-sm text-muted-foreground hover:text-foreground"
            >
              Back to sign-in form
            </button>
          </div>
        ) : activeSection === "strategy" ? (
          <form onSubmit={handleSignIn} className="space-y-5">
            <div className="space-y-2">
              <span className="text-xs font-medium text-muted-foreground">
                Where will you use the bot?
              </span>
              <div
                className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                role="radiogroup"
                aria-label="Device"
              >
                {DEVICES.map((value) => (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={device === value}
                    onClick={() => setDevice(value)}
                    className={`rounded-lg border px-3 py-2.5 text-sm font-medium ${
                      device === value
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-input text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 text-xs font-medium text-muted-foreground">
                Broker
                <select
                  required
                  value={broker}
                  onChange={(event) => setBroker(event.target.value)}
                  className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-hidden focus:border-primary"
                >
                  <option value="" disabled>
                    Select your broker
                  </option>
                  {BROKERS.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1.5 text-xs font-medium text-muted-foreground">
                Trading platform
                <select
                  value={tradingPlatform}
                  onChange={(event) => setTradingPlatform(event.target.value)}
                  className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-hidden focus:border-primary"
                >
                  {TRADING_PLATFORMS.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <section
              className="rounded-xl border border-border bg-background p-4"
              aria-labelledby="install-guide-title"
            >
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div className="min-w-0 flex-1">
                  <h3 id="install-guide-title" className="font-semibold">
                    Install guide · {device}
                  </h3>
                  <h4 className="mt-3 text-sm font-medium">{installTitle}</h4>
                  {showInstallGuide ? (
                    <>
                      <ol className="mt-2 list-inside list-decimal space-y-1 text-sm text-muted-foreground">
                        {tradingPlatform === "MetaTrader 5" ||
                        tradingPlatform === "MetaTrader 4" ? (
                          <>
                            <li>Open MetaEditor (F4).</li>
                            <li>Compile the Expert Advisor (F7).</li>
                            <li>Load it onto a chart in {tradingPlatform}.</li>
                            <li>Review its settings before enabling it.</li>
                          </>
                        ) : (
                          <>
                            <li>
                              Install the official {tradingPlatform} app for {device}.
                            </li>
                            <li>Use the platform’s supported bot or automation setup.</li>
                            <li>Review permissions and risk settings before enabling anything.</li>
                          </>
                        )}
                      </ol>
                      <button
                        type="button"
                        onClick={() => setShowInstallGuide(false)}
                        className="mt-3 text-sm font-semibold text-primary hover:underline"
                      >
                        Got it
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowInstallGuide(true)}
                      className="mt-3 text-sm font-semibold text-primary hover:underline"
                    >
                      Show install steps
                    </button>
                  )}
                </div>
              </div>
            </section>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 text-xs font-medium text-muted-foreground">
                Broker Account ID
                <input
                  required
                  value={accountId}
                  onChange={(event) => setAccountId(event.target.value)}
                  placeholder="e.g. 1112233"
                  autoComplete="off"
                  className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-hidden focus:border-primary"
                />
              </label>
              <label className="space-y-1.5 text-xs font-medium text-muted-foreground">
                Broker Server Name
                <input
                  required
                  value={server}
                  onChange={(event) => setServer(event.target.value)}
                  placeholder="As shown in your broker app"
                  autoComplete="off"
                  className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-hidden focus:border-primary"
                />
              </label>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between gap-3">
                <label
                  htmlFor="signup-access-code"
                  className="text-xs font-medium text-muted-foreground"
                >
                  Licence / Access code
                </label>
                <button
                  type="button"
                  onClick={() => {
                    onOpenChange(false);
                    void navigate({ to: "/checkout" });
                  }}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Get code
                </button>
              </div>
              <input
                id="signup-access-code"
                required
                value={accessCode}
                onChange={(event) => {
                  setAccessCode(event.target.value);
                  setAccessCodeError("");
                }}
                placeholder="Enter activation code"
                autoComplete="off"
                aria-invalid={Boolean(accessCodeError)}
                aria-describedby={accessCodeError ? "signup-access-code-error" : undefined}
                className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-hidden focus:border-primary"
              />
              {accessCodeError && (
                <p id="signup-access-code-error" className="mt-1.5 text-xs text-down" role="alert">
                  {accessCodeError}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="h-11 w-full rounded-lg bg-primary font-semibold text-primary-foreground hover:brightness-110"
            >
              Sign in
            </button>
          </form>
        ) : activeSection === "position" ? (
          <section className="space-y-5">
            <div>
              <h3 className="text-base font-bold">Controls</h3>
              <p className="mt-1 text-xs text-muted-foreground">Choose the pair and configure position execution.</p>
            </div>
            <div>
              <label className="block space-y-1.5 text-xs font-medium text-muted-foreground">
                Pair
                <select
                  value={selectedPair}
                  onChange={(event) => setSelectedPair(event.target.value as (typeof FOREX_PAIR_OPTIONS)[number])}
                  className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-hidden focus:border-primary"
                >
                  {FOREX_PAIR_OPTIONS.map((pair) => (
                    <option key={pair} value={pair}>{pair}</option>
                  ))}
                </select>
              </label>
            </div>
            <div>
              <label className="block space-y-1.5 text-xs font-medium text-muted-foreground">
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
                <p className="mt-2 rounded-lg border border-border bg-background px-3 py-2 text-xs leading-5 text-muted-foreground">
                  <span className="font-medium text-foreground">Advantage: </span>
                  {FOREX_STRATEGY_OPTIONS.find((strategy) => strategy.name === selectedStrategy)?.advantage}
                </p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[["Lot size", "0.01"], ["Number of trades", "1"], ["Take profit", "12 pips"], ["Stop loss", "12 pips"]].map(([label, value]) => (
                <label key={label} className="space-y-1.5 text-xs font-medium text-muted-foreground">
                  {label}
                  <input value={value} readOnly className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground" />
                </label>
              ))}
            </div>
          </section>
        ) : (
          <section className="space-y-4">
            <div>
              <h3 className="text-base font-bold">Live overview</h3>
              <p className="mt-1 text-xs text-muted-foreground">Generated preview data. No real broker account is connected.</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[["Balance", "—"], ["Equity", "—"], ["Floating P/L", "0.00"], ["Account", "Not linked"]].map(([label, value]) => (
                <div key={label} className="min-h-24 rounded-xl border border-border bg-background p-4">
                  <div className="text-xs text-muted-foreground">{label}</div>
                  <div className="mt-3 font-mono text-base font-bold">{value}</div>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-border bg-background p-4">
              <h4 className="font-semibold">Open trades (0)</h4>
              <p className="mt-3 text-xs text-muted-foreground">No open trades.</p>
            </div>
            <div className="rounded-xl border border-border bg-background p-4">
              <h4 className="font-semibold">Bot log</h4>
              <p className="mt-3 text-xs text-muted-foreground">Waiting to start…</p>
            </div>
          </section>
        )}
      </DialogContent>
    </Dialog>
  );
}
