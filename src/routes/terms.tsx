import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/site/GuidePage";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms, risk & privacy — FlaxBot" },
      { name: "description", content: "Read the FlaxBot prototype terms, risk disclaimer and privacy notes." },
      { property: "og:title", content: "FlaxBot — Terms and privacy" },
      { property: "og:description", content: "This prototype does not sell software or process payments." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <GuidePage label="Legal" title="Prototype terms and privacy" intro="Please read these notes before using the browser preview.">
      <div className="space-y-10 text-muted-foreground [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-foreground [&_p]:mt-3">
        <section id="terms" className="scroll-mt-28">
          <h2>Prototype scope</h2>
          <p>FlaxBot is a prototype website. It does not sell software, licences or access keys, and it does not take payments of any kind.</p>
          <p>The browser preview uses generated price movements. It never connects to a broker, exchange or trading account and never places orders.</p>
        </section>
        <section id="risk" className="scroll-mt-28">
          <h2>Risk disclaimer</h2>
          <p>Browser-generated results are illustrative and do not predict anything. Nothing on this site is investment advice.</p>
          <p>Real trading of leveraged products carries a high risk of losing money. Be wary of any service that promises automated profits, asks for payment in crypto only, or adds fees after you have paid.</p>
        </section>
        <section id="privacy" className="scroll-mt-28">
          <h2>Privacy</h2>
          <p>No accounts, no forms that send data, no tracking cookies. Your theme choice and browser preview settings are kept in your own browser only.</p>
          <p>Last updated: December 2026.</p>
        </section>
      </div>
    </GuidePage>
  );
}
