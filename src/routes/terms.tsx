import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/site/GuidePage";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Demo terms, risk & privacy — Scalper Sim" },
      { name: "description", content: "Scalper Sim is a demonstration site. Read the demo terms, risk disclaimer and privacy notes." },
      { property: "og:title", content: "Scalper Sim — Demo terms" },
      { property: "og:description", content: "This site is a demo. No product is sold and no data is collected." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <GuidePage label="Legal" title="Demo terms and privacy" intro="Please read these before using the simulator.">
      <div className="space-y-10 text-muted-foreground [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-foreground [&_p]:mt-3">
        <section id="terms" className="scroll-mt-28">
          <h2>This is a demo</h2>
          <p>Scalper Sim is a demonstration website. It does not sell software, licences or access keys, and it does not take payments of any kind.</p>
          <p>The “engine” is a short script running in your browser on random-walk prices. It never connects to a broker, exchange or trading account.</p>
        </section>
        <section id="risk" className="scroll-mt-28">
          <h2>Risk disclaimer</h2>
          <p>Simulated results are not real and do not predict anything. Nothing on this site is investment advice.</p>
          <p>Real trading of leveraged products carries a high risk of losing money. Be wary of any service that promises automated profits, asks for payment in crypto only, or adds fees after you have paid.</p>
        </section>
        <section id="privacy" className="scroll-mt-28">
          <h2>Privacy</h2>
          <p>No accounts, no forms that send data, no tracking cookies. Your theme choice and simulator settings are kept in your own browser only.</p>
          <p>Last updated: December 2026.</p>
        </section>
      </div>
    </GuidePage>
  );
}
