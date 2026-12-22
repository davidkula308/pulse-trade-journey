import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Check, Copy, Info, KeyRound, Mail, MessageCircle, QrCode } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";

import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Get license key — FlaxBot" },
      { name: "description", content: "Preview the FlaxBot checkout interface. Coin, delivery, payment-address and confirmation steps use placeholders; no payment is processed." },
      { property: "og:title", content: "FlaxBot — Get license key" },
      { property: "og:description", content: "An interactive checkout preview. No payment is processed and no real wallet address is generated." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Checkout,
});

type Coin = { id: string; name: string; symbol: string; networks: string[] };

const COINS: Coin[] = [
  { id: "btc", name: "Bitcoin", symbol: "BTC", networks: ["Bitcoin"] },
  { id: "sol", name: "Solana", symbol: "SOL", networks: ["Solana"] },
  { id: "eth", name: "Ethereum", symbol: "ETH", networks: ["Ethereum (ERC-20)"] },
  { id: "bnb", name: "BNB", symbol: "BNB", networks: ["BNB Smart Chain (BEP-20)"] },
  { id: "usdt", name: "Tether USD", symbol: "USDT", networks: ["Tron (TRC-20)", "Ethereum (ERC-20)", "BNB Smart Chain (BEP-20)", "Solana"] },
];

type Channel = "email" | "whatsapp";
type Step = 1 | 2 | 3 | 4;

/** Placeholder only. It is not a valid address on any chain. */
function placeholderAddress(symbol: string) {
  return `PREVIEW-${symbol}-NOT-A-REAL-ADDRESS`;
}

function makePreviewKey() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const part = () => Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)] ?? "X").join("");
  return `PREVIEW-${part()}-${part()}`;
}

function Checkout() {
  const [step, setStep] = useState<Step>(1);
  const [coinId, setCoinId] = useState<string>("btc");
  const [network, setNetwork] = useState<string>("Bitcoin");
  const [channel, setChannel] = useState<Channel>("email");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [showAddress, setShowAddress] = useState(false);
  const [key, setKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const coin = COINS.find((c) => c.id === coinId) ?? COINS[0]!;
  const target = channel === "email" ? email.trim() : whatsapp.trim();
  const targetValid = channel === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(target) : /^\+?[0-9 ]{7,18}$/.test(target);
  const address = placeholderAddress(coin.symbol);

  const pickCoin = (c: Coin) => {
    setCoinId(c.id);
    setNetwork(c.networks[0] ?? "");
    setShowAddress(false);
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      toast("Couldn't copy", { description: "Select the text and copy it by hand." });
    }
  };

  return (
    <PageShell>
      <section className="grid-bg px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-warn/40 bg-warn/10 px-4 py-3 text-sm">
            <Info className="h-4 w-4 text-warn" />
            <span>Checkout preview only. Nothing is charged, the address is a placeholder, and form entries stay in this browser.</span>
          </div>

          <h1 className="mt-10 flex flex-wrap items-center gap-3 text-4xl font-black tracking-tight sm:text-5xl">
            Get License Key
          </h1>

          <ol className="mt-6 flex items-center gap-2 text-xs" aria-label="Checkout steps">
            {(["Method", "Delivery", "Pay", "Confirm"] as const).map((label, i) => {
              const n = (i + 1) as Step;
              const active = step === n;
              return (
                <li key={label} className={`flex items-center gap-2 rounded-full border px-3 py-1 font-mono uppercase tracking-wider ${active ? "border-primary bg-primary/10 text-foreground" : n < step ? "border-primary/40 text-primary" : "border-border text-hint"}`} aria-current={active ? "step" : undefined}>
                  <span>{n}</span> {label}
                </li>
              );
            })}
          </ol>

          <div className="mt-8 space-y-4">
            {step === 1 && (
              <Card title="Choose how to pay">
                <div className="flex items-center justify-between rounded-lg border border-border bg-background p-4">
                  <div>
                    <div className="font-bold">Order summary · FlaxBot license</div>
                    <div className="text-sm text-muted-foreground">Example price · no purchase available</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-black">£500</div>
                    <div className="text-xs text-warn">example price · not charged</div>
                  </div>
                </div>

                <h3 className="mt-6 text-sm font-semibold">Pick a coin</h3>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-5" role="radiogroup" aria-label="Coin">
                  {COINS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      role="radio"
                      aria-checked={coinId === c.id}
                      onClick={() => pickCoin(c)}
                      className={`rounded-lg border px-2 py-3 text-center transition ${coinId === c.id ? "border-primary bg-primary/10" : "border-input hover:border-muted-foreground"}`}
                    >
                      <div className="font-mono text-sm font-bold">{c.symbol}</div>
                      <div className="text-[11px] text-muted-foreground">{c.name}</div>
                    </button>
                  ))}
                </div>

                <h3 className="mt-6 text-sm font-semibold">Network</h3>
                <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Network">
                  {coin.networks.map((n) => (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={network === n}
                      onClick={() => setNetwork(n)}
                      className={`rounded-lg border px-3 py-2 text-xs transition ${network === n ? "border-primary bg-primary/10 text-foreground" : "border-input text-muted-foreground hover:text-foreground"}`}
                    >
                      {n}
                    </button>
                  ))}
                </div>

                <PrimaryButton onClick={() => setStep(2)}>Continue</PrimaryButton>
              </Card>
            )}

            {step === 2 && (
              <Card title="Where should your key go?">
                <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Delivery channel">
                  {(
                    [
                      ["email", "Email", Mail],
                      ["whatsapp", "WhatsApp", MessageCircle],
                    ] as const
                  ).map(([id, label, Icon]) => (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={channel === id}
                      onClick={() => setChannel(id)}
                      className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-3 text-sm transition ${channel === id ? "border-primary bg-primary/10" : "border-input text-muted-foreground hover:text-foreground"}`}
                    >
                      <Icon className="h-4 w-4" /> {label}
                    </button>
                  ))}
                </div>

                <label className="mt-5 block text-xs font-medium text-muted-foreground" htmlFor="delivery-target">
                  {channel === "email" ? "Your email" : "Your WhatsApp number"}
                </label>
                {channel === "email" ? (
                  <input id="delivery-target" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="off" className="mt-1.5 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-hidden focus:border-primary" />
                ) : (
                  <input id="delivery-target" type="tel" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="+00 000 000 0000" autoComplete="off" className="mt-1.5 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-hidden focus:border-primary" />
                )}
                <p className="mt-1.5 text-xs text-hint">This preview stays in your browser and sends no message. Use a placeholder value.</p>

                <h3 className="mt-6 text-sm font-semibold">Delivery message preview</h3>
                <div className="mt-2 rounded-lg border border-dashed border-input bg-background p-4 text-sm" data-testid="delivery-preview">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-hint">
                    {channel === "email" ? `To: ${target || "your email"} · Subject: Your FlaxBot access key` : `WhatsApp to ${target || "your number"}`}
                  </div>
                  <p className="mt-2 text-muted-foreground">
                    Sample message: your FlaxBot license selection is {coin.symbol} on {network}. A sample access key would appear here; no message is sent and no key is issued.
                  </p>
                </div>

                <label className="mt-5 flex items-start gap-2 text-sm text-muted-foreground">
                  <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="mt-1 h-4 w-4 accent-[var(--color-primary)]" />
                  <span>
                    I accept the <Link to="/terms" className="text-primary underline">preview terms</Link> and understand that no live order or payment is created.
                  </span>
                </label>

                <div className="mt-6 flex gap-3">
                  <button type="button" onClick={() => setStep(1)} className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-border px-4 text-sm text-muted-foreground hover:text-foreground">
                    <ArrowLeft className="h-4 w-4" /> Back
                  </button>
                  <button
                    type="button"
                    disabled={!accepted || !targetValid}
                    onClick={() => setStep(3)}
                    className="h-11 flex-1 rounded-lg bg-primary font-semibold text-primary-foreground transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    I accept, proceed
                  </button>
                </div>
                {!targetValid && target.length > 0 && <p className="mt-2 text-xs text-down">{channel === "email" ? "Enter an email like name@example.com." : "Enter digits only, 7 to 15 numbers, optional + at the start."}</p>}
              </Card>
            )}

            {step === 3 && (
              <Card title="Payment address preview">
                <div className="grid gap-2 rounded-lg border border-border bg-background p-4 text-sm sm:grid-cols-3">
                  <Summary k="Example total" v="£500 · not charged" />
                  <Summary k="Coin" v={`${coin.symbol} · ${network}`} />
                  <Summary k="Key goes to" v={`${channel === "email" ? "Email" : "WhatsApp"}: ${target}`} />
                </div>

                {!showAddress ? (
                  <PrimaryButton onClick={() => setShowAddress(true)}>
                    <QrCode className="h-4 w-4" /> Show placeholder address
                  </PrimaryButton>
                ) : (
                  <div className="mt-6 space-y-4">
                    <div className="mx-auto w-fit rounded-xl bg-white p-4" data-testid="preview-qr">
                      <QRCodeSVG value={`FLAXBOT PREVIEW - NOT A PAYMENT ADDRESS - ${coin.symbol}`} size={176} />
                    </div>
                    <div className="flex items-center gap-2 rounded-lg border border-primary/40 bg-primary/10 p-3">
                      <code className="min-w-0 flex-1 break-all font-mono text-sm font-bold" data-testid="preview-address">
                        {address}
                      </code>
                      <button type="button" onClick={() => void copy(address)} className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground">
                        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        {copied ? "Copied" : "Copy"}
                      </button>
                    </div>
                    <p className="rounded-lg border border-warn/40 bg-warn/10 px-3 py-2 text-xs">
                      This is a placeholder, not a wallet or payment destination. It is invalid on every network. Never send money to it.
                    </p>
                    <button type="button" onClick={() => { setKey(makePreviewKey()); setStep(4); }} className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-border text-sm font-semibold transition hover:bg-accent">
                      <KeyRound className="h-4 w-4" /> View confirmation preview
                    </button>
                  </div>
                )}

                <button type="button" onClick={() => setStep(2)} className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
              </Card>
            )}

            {step === 4 && (
              <Card title="Confirmation preview">
                <div className="grid gap-2 rounded-lg border border-border bg-background p-4 text-sm sm:grid-cols-3">
                  <Summary k="Example total" v="£500 · not charged" />
                  <Summary k="Payment method" v={`${coin.symbol} · ${network}`} />
                  <Summary k="Delivery" v={channel === "email" ? "Email preview" : "WhatsApp preview"} />
                </div>
                <div className="mt-5 flex items-center gap-3 rounded-lg border border-primary/40 bg-background p-4">
                  <KeyRound className="h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <div className="font-semibold">Sample access key</div>
                    <code className="font-mono text-lg font-bold tracking-wider" data-testid="preview-key">{key}</code>
                  </div>
                </div>
                <p className="mt-4 rounded-lg border border-warn/40 bg-warn/10 px-3 py-2 text-sm">
                  No order, payment or license was created. This sample key is not redeemable and unlocks nothing.
                </p>
                <Link to="/simulator" className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-lg bg-primary font-semibold text-primary-foreground hover:brightness-110">
                  Open browser preview
                </Link>
                <button type="button" onClick={() => setStep(3)} className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
                  <ArrowLeft className="h-4 w-4" /> Back to payment preview
                </button>
              </Card>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Summary({ k, v }: { k: string; v: string }) {
  return (
    <div className="min-w-0">
      <div className="font-mono text-[10px] uppercase tracking-widest text-hint">{k}</div>
      <div className="mt-1 break-words font-semibold">{v}</div>
    </div>
  );
}

function PrimaryButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary font-semibold text-primary-foreground transition hover:brightness-110">
      {children}
    </button>
  );
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-raised p-5">
      <h2 className="mb-4 font-bold">{title}</h2>
      {children}
    </div>
  );
}
