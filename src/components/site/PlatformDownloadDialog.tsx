import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Info, MessageCircle } from "lucide-react";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { TELEGRAM_SUPPORT_URL } from "@/components/site/TelegramSupport";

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
  ].join("\n");
  const reviewUrl = `${TELEGRAM_SUPPORT_URL}?text=${encodeURIComponent(reviewMessage)}`;

  const installTitle =
    tradingPlatform === "MetaTrader 4" || tradingPlatform === "MetaTrader 5"
      ? `Install the EA in MT${tradingPlatform.endsWith("4") ? "4" : "5"} first`
      : `Prepare ${tradingPlatform} first`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-xl overflow-y-auto overscroll-contain border-border bg-raised sm:rounded-2xl">
        <DialogHeader className="sticky top-0 z-10 bg-raised pr-10">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onOpenChange(false);
                void navigate({ to: "/" });
              }}
              aria-label="Back home"
              title="Back home"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <DialogTitle>Sign up</DialogTitle>
            <a
              href={TELEGRAM_SUPPORT_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Contact support on Telegram"
              title="Contact support on Telegram"
              className="ml-auto inline-flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <MessageCircle className="h-3.5 w-3.5" />
            </a>
          </div>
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
        ) : (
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
        )}
      </DialogContent>
    </Dialog>
  );
}
