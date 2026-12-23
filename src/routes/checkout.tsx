import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Check, Copy, ExternalLink, QrCode, Mail, MessageCircle } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";

import { PageShell } from "@/components/site/PageShell";
import { TelegramSupportCard, TELEGRAM_SUPPORT_URL } from "@/components/site/TelegramSupport";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Get license key — FluxBot" },
      { name: "description", content: "Choose a payment method and key delivery channel." },
      { property: "og:title", content: "FluxBot — Get license key" },
      { property: "og:description", content: "FluxBot license key checkout." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Checkout,
});

type Coin = { id: string; name: string; symbol: string; networks: string[]; address: string };

const COINS: Coin[] = [
  { id: "btc", name: "Bitcoin", symbol: "BTC", networks: ["Bitcoin"], address: "18paofz2KHvrBX99fCyfhs5TCSrz5SmfWo" },
  { id: "eth", name: "Ethereum", symbol: "ETH", networks: ["Ethereum (ERC-20)"], address: "0xdd13aa40657ba38bd4ccf911290122fcfe039a49" },
  { id: "usdt-trc20", name: "Tether USD", symbol: "USDT", networks: ["Tron (TRC-20)"], address: "TAftdisE1a5pk6e3mptby5uBJZTMgoXxE4" },
];

type Channel = "email" | "whatsapp";
type Step = 1 | 2 | 3 | 4;

function Checkout() {
  const [step, setStep] = useState<Step>(1);
  const [coinId, setCoinId] = useState<string>("btc");
  const [network, setNetwork] = useState<string>("Bitcoin");
  const [channel, setChannel] = useState<Channel>("email");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [showAddress, setShowAddress] = useState(false);
  const [copied, setCopied] = useState(false);
  const [transactionId, setTransactionId] = useState("");
  const [reviewPrepared, setReviewPrepared] = useState(false);
  const coin = COINS.find((c) => c.id === coinId) ?? COINS[0]!;
  const target = channel === "email" ? email.trim() : whatsapp.trim();
  const targetValid = channel === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(target) : /^\+?[0-9 ]{7,18}$/.test(target);
  const normalizedTransactionId = transactionId.trim();
  const transactionIdValid = /^[a-zA-Z0-9:_-]{12,200}$/.test(normalizedTransactionId);

  const pickCoin = (c: Coin) => {
    setCoinId(c.id);
    setNetwork(c.networks[0] ?? "");
    setShowAddress(false);
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(coin.address);
      setCopied(true);
      toast.success("Address copied");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast("Couldn't copy address", { description: "Select the address and copy it manually." });
    }
  };

  const prepareReviewRequest = () => {
    const message = [
      "FluxBot payment review request",
      `Order: FluxBot license · £500`,
      `Payment method: ${coin.symbol} · ${network}`,
      `Receiving address: ${coin.address}`,
      `Transaction ID: ${normalizedTransactionId}`,
      `Delivery: ${channel === "email" ? "Email" : "WhatsApp"} · ${target}`,
    ].join("\n");
    const telegramUrl = `${TELEGRAM_SUPPORT_URL}?text=${encodeURIComponent(message)}`;
    window.open(telegramUrl, "_blank", "noopener,noreferrer");
    setReviewPrepared(true);
  };

  return (
    <PageShell>
      <section className="grid-bg px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="mt-10 flex flex-wrap items-center gap-3 text-4xl font-black tracking-tight sm:text-5xl">
            Get License Key
          </h1>

          <div className="mt-6 flex items-center justify-between rounded-xl border border-border bg-raised px-4 py-4">
            <span className="text-sm font-medium">Order summary · FluxBot license</span>
            <span className="text-xl font-black">£500</span>
          </div>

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
                  <input id="delivery-target" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" autoComplete="off" className="mt-1.5 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-hidden focus:border-primary" />
                ) : (
                  <input id="delivery-target" type="tel" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="+00 000 000 0000" autoComplete="off" className="mt-1.5 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-hidden focus:border-primary" />
                )}
                <p className="mt-1.5 text-xs text-hint">This page does not send or store your contact details.</p>

                <label className="mt-5 flex items-start gap-2 text-sm text-muted-foreground">
                  <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="mt-1 h-4 w-4 accent-[var(--color-primary)]" />
                  <span>
                    I accept the <Link to="/terms" className="text-primary underline">license, refund and privacy terms</Link> and understand that trading software does not guarantee returns.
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
                    Continue
                  </button>
                </div>
                {!targetValid && target.length > 0 && <p className="mt-2 text-xs text-down">{channel === "email" ? "Enter a valid email address." : "Enter digits only, 7 to 15 numbers, optional + at the start."}</p>}
              </Card>
            )}

            {step === 3 && (
              <Card title="Payment">
                <div className="grid gap-2 rounded-lg border border-border bg-background p-4 text-sm sm:grid-cols-3">
                  <Summary k="Order total" v="£500" />
                  <Summary k="Coin" v={`${coin.symbol} · ${network}`} />
                  <Summary k="Key goes to" v={`${channel === "email" ? "Email" : "WhatsApp"}: ${target}`} />
                </div>
                <p className="mt-4 rounded-lg border border-warn/40 bg-warn/10 p-3 text-xs text-muted-foreground">
                  This demo does not process or verify payments or automatically issue a key. Confirm payment details with support before sending funds; crypto transfers cannot be reversed.
                </p>
                {!showAddress ? (
                  <PrimaryButton onClick={() => setShowAddress(true)}>
                    <QrCode className="h-4 w-4" /> Generate Address
                  </PrimaryButton>
                ) : (
                  <div className="mt-5 space-y-4">
                    <p className="text-sm font-semibold">Send {coin.symbol} on {network} to this address</p>
                    <div className="mx-auto w-fit rounded-xl bg-white p-4">
                      <QRCodeSVG value={coin.address} size={192} aria-label={`${coin.symbol} payment address QR code`} />
                    </div>
                    <div className="flex flex-col gap-3 rounded-xl border border-border bg-background p-4 sm:flex-row sm:items-center">
                      <code className="min-w-0 flex-1 break-all font-mono text-sm font-semibold">{coin.address}</code>
                      <button type="button" onClick={() => void copyAddress()} className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-accent">
                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        {copied ? "Copied" : "Copy address"}
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground">Only send {coin.symbol} using the {network} network. Transfers on the wrong network may be lost.</p>
                    <PrimaryButton onClick={() => setStep(4)}>
                      I have paid <ExternalLink className="h-4 w-4" />
                    </PrimaryButton>
                  </div>
                )}

                <button type="button" onClick={() => setStep(2)} className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
              </Card>
            )}

            {step === 4 && (
              <Card title={reviewPrepared ? "Payment review" : "Submit payment for review"}>
                {reviewPrepared ? (
                  <div className="space-y-4">
                    <div className="rounded-xl border border-primary/40 bg-primary/10 p-4">
                      <h3 className="font-bold">Your details are ready in Telegram</h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Send the prepared message in Telegram to submit your payment for review. The team can review it after receiving your transaction ID and will follow up through your selected delivery channel.
                      </p>
                    </div>
                    <a
                      href={`${TELEGRAM_SUPPORT_URL}?text=${encodeURIComponent(`FluxBot payment review request\nOrder: FluxBot license · £500\nPayment method: ${coin.symbol} · ${network}\nReceiving address: ${coin.address}\nTransaction ID: ${normalizedTransactionId}\nDelivery: ${channel === "email" ? "Email" : "WhatsApp"} · ${target}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 font-semibold text-primary-foreground hover:brightness-110"
                    >
                      <MessageCircle className="h-4 w-4" /> Open Telegram request
                    </a>
                    <p className="text-xs text-muted-foreground">The request is not submitted until you send it in Telegram. Never share passwords, seed phrases or private keys.</p>
                    <button type="button" onClick={() => setStep(3)} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
                      <ArrowLeft className="h-4 w-4" /> Back to payment details
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(event) => {
                      event.preventDefault();
                      if (transactionIdValid) prepareReviewRequest();
                    }}
                  >
                    <label className="block text-sm font-medium" htmlFor="transaction-id">Transaction ID (TXID)</label>
                    <input
                      id="transaction-id"
                      name="transactionId"
                      autoComplete="off"
                      spellCheck={false}
                      required
                      minLength={12}
                      maxLength={200}
                      value={transactionId}
                      onChange={(event) => setTransactionId(event.target.value)}
                      placeholder="Paste the TXID"
                      className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 font-mono text-sm outline-hidden focus:border-primary"
                    />
                    <p className="mt-2 text-xs text-muted-foreground">You can find it in your wallet’s transaction history.</p>
                    {transactionId.length > 0 && !transactionIdValid && (
                      <p className="mt-2 text-xs text-down">Enter a transaction ID using 12–200 letters, numbers, colons, underscores or hyphens.</p>
                    )}
                    <button
                      type="submit"
                      disabled={!transactionIdValid}
                      className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 font-semibold text-primary-foreground hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Submit for review <ExternalLink className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => setStep(3)} className="mt-5 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                  </form>
                )}
              </Card>
            )}
          </div>

          <div className="mt-8">
            <TelegramSupportCard />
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
