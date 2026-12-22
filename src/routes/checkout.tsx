import { Link, createFileRoute } from "@tanstack/react-router";
import { Ban, Check, Copy, FlaskConical, KeyRound } from "lucide-react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";

import { DemoPill } from "@/components/site/Logo";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Demo checkout — Scalper Sim (no payment taken)" },
      { name: "description", content: "A walkthrough of the checkout screens. Payments are disabled; you get a made-up demo key for the simulator." },
      { property: "og:title", content: "Scalper Sim — Demo checkout" },
      { property: "og:description", content: "Payments are disabled on this demo site. Get a free made-up demo key instead." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Checkout,
});

function makeKey() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const part = () => Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)] ?? "X").join("");
  return `DEMO-${part()}-${part()}`;
}

function Checkout() {
  const [key, setKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (!key) return;
    try {
      await navigator.clipboard.writeText(key);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      toast("Couldn't copy", { description: "Select the key and copy it by hand." });
    }
  };

  return (
    <PageShell>
      <section className="grid-bg px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-warn/40 bg-warn/10 px-4 py-3 text-sm">
            <FlaskConical className="h-4 w-4 text-warn" />
            <span>This is a demo checkout. No coin, wallet, card or payment of any kind is used.</span>
          </div>

          <h1 className="mt-10 flex items-center gap-3 text-4xl font-black tracking-tight sm:text-5xl">
            Checkout <DemoPill className="text-xs" />
          </h1>
          <p className="mt-3 text-muted-foreground">The real-product mock-up would take payment here. In this demo you skip straight to a made-up key.</p>

          <div className="mt-10 space-y-4">
            <Card n="1" title="Plan">
              <div className="flex items-center justify-between rounded-lg border border-border bg-background p-4">
                <div>
                  <div className="font-bold">Pro (simulated)</div>
                  <div className="text-sm text-muted-foreground">Full browser simulator</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground line-through">£500</div>
                  <div className="text-2xl font-black">£0</div>
                </div>
              </div>
            </Card>

            <Card n="2" title="Payment">
              <div className="flex items-start gap-3 rounded-lg border border-dashed border-input bg-background/60 p-4 text-sm text-muted-foreground">
                <Ban className="mt-0.5 h-4 w-4 shrink-0 text-warn" />
                <p>Payments are switched off on this demo site. You will never be asked for money, crypto, card details or wallet addresses here.</p>
              </div>
            </Card>

            <Card n="3" title="Demo key">
              {key ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 rounded-lg border border-primary/40 bg-primary/10 p-4">
                    <KeyRound className="h-5 w-5 text-primary" />
                    <code className="font-mono text-lg font-bold tracking-wider" data-testid="demo-key">
                      {key}
                    </code>
                    <button type="button" onClick={() => void copy()} className="ml-auto inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground">
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <p className="text-xs text-hint">This key is random text. It unlocks nothing and isn't checked anywhere.</p>
                  <Link to="/simulator" className="flex h-11 items-center justify-center rounded-lg bg-primary font-semibold text-primary-foreground transition hover:brightness-110">
                    Open the simulator
                  </Link>
                </div>
              ) : (
                <button type="button" onClick={() => setKey(makeKey())} className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary font-semibold text-primary-foreground transition hover:brightness-110">
                  <KeyRound className="h-4 w-4" /> Generate demo key
                </button>
              )}
            </Card>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Card({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-raised p-5">
      <h2 className="mb-4 flex items-center gap-2 font-bold">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 font-mono text-xs text-primary">{n}</span>
        {title}
      </h2>
      {children}
    </div>
  );
}
