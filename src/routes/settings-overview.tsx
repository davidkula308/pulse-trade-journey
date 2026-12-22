import { Link, createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { GuidePage } from "@/components/site/GuidePage";

export const Route = createFileRoute("/settings-overview")({
  head: () => ({
    meta: [
      { title: "Settings overview — FlaxBot" },
      { name: "description", content: "What each control and setting in the browser preview does." },
      { property: "og:title", content: "FlaxBot — Settings overview" },
      { property: "og:description", content: "How to configure the browser preview." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SettingsOverview,
});

const FIELDS = [
  ["Base balance", "The virtual starting balance shown in the preview."],
  ["Lot size", "Size of each example position."],
  ["Positions per setup", "How many orders open together when a setup fires."],
  ["Max open setups", "Cap on setups open at the same time."],
  ["Take profit / Stop loss (pips)", "Fixed distance from entry for every order's exit levels."],
  ["Cooldown (ticks)", "Pause between setups, counted in preview ticks."],
] as const;

function SettingsOverview() {
  return (
    <GuidePage label="Guide" title="Settings overview" intro="How to configure the browser preview page.">
      <div className="space-y-10">
        <Block title="Engine controls">
          <p>On, Pause, Off and Restart sit at the top of the browser preview. Off closes every example position at the current generated price. Restart clears the virtual balance and history. The 1×/2×/4× buttons change how quickly preview values update.</p>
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
          <p className="mt-4">Changed fields enable Save Configuration. Discard puts the old values back. The browser preview uses the new values straight away and remembers them in this browser.</p>
        </Block>
        <Block title="Symbols">
          <p>Touch a pair to choose it or drop it, then press Save Configuration. At least one pair stays chosen. The engine takes setups on the chosen pairs in turn.</p>
        </Block>
      </div>
      <Link to="/simulator" className="mt-10 inline-flex h-11 items-center rounded-lg bg-primary px-5 font-semibold text-primary-foreground hover:brightness-110">
        Open the browser preview →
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
