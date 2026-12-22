import { Link, createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { GuidePage } from "@/components/site/GuidePage";

export const Route = createFileRoute("/settings-overview")({
  head: () => ({
    meta: [
      { title: "Settings overview — Scalper Sim demo" },
      { name: "description", content: "What each control and setting in the demo simulator does." },
      { property: "og:title", content: "Scalper Sim — Settings overview" },
      { property: "og:description", content: "How to configure the simulated engine." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SettingsOverview,
});

const FIELDS = [
  ["Base balance", "The virtual starting balance in simulated dollars."],
  ["Lot size", "Size of each simulated position."],
  ["Positions per setup", "How many orders open together when a setup fires."],
  ["Max open setups", "Cap on setups open at the same time."],
  ["Take profit / Stop loss (pips)", "Fixed distance from entry for every order's exit levels."],
  ["Cooldown (ticks)", "Pause between setups, counted in simulator ticks."],
] as const;

function SettingsOverview() {
  return (
    <GuidePage label="Guide" title="Settings overview" intro="How to configure the simulated engine on the Simulator page.">
      <div className="space-y-10">
        <Block title="Engine controls">
          <p>On, Pause, Off and Restart sit at the top of the Simulator page. Off closes every simulated position at the current price. Restart clears the virtual balance and history. The 1×/2×/4× buttons change how fast the simulated market moves.</p>
        </Block>
        <Block title="Sizing and levels">
          <div className="grid gap-3 sm:grid-cols-2">
            {FIELDS.map(([k, v]) => (
              <div key={k} className="rounded-xl border border-border bg-raised p-4">
                <div className="font-semibold text-foreground">{k}</div>
                <div className="mt-1 text-sm">{v}</div>
              </div>
            ))}
          </div>
          <p className="mt-4">Changed fields enable Save Configuration. Discard puts the old values back. The simulator uses the new values straight away and remembers them in this browser.</p>
        </Block>
        <Block title="Symbols">
          <p>Touch a pair to choose it or drop it, then press Save Configuration. At least one pair stays chosen. The engine takes setups on the chosen pairs in turn.</p>
        </Block>
      </div>
      <Link to="/simulator" className="mt-10 inline-flex h-11 items-center rounded-lg bg-primary px-5 font-semibold text-primary-foreground hover:brightness-110">
        Open the simulator →
      </Link>
    </GuidePage>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="mt-3 text-muted-foreground">{children}</div>
    </section>
  );
}
