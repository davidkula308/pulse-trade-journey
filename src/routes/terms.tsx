import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/site/GuidePage";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms, risk & privacy — FluxBot" },
      { name: "description", content: "Read the FluxBot terms, risk disclaimer and privacy notes." },
      { property: "og:title", content: "FluxBot — Terms and privacy" },
      { property: "og:description", content: "Terms, risk disclaimer and privacy information." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <GuidePage label="Legal" title="Terms and privacy" intro="Please read these notes before using the trading dashboard.">
      <div className="space-y-10 text-muted-foreground [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-foreground [&_p]:mt-3">
        <section id="terms" className="scroll-mt-28">
          <h2>Service availability</h2>
          <p>This site is a client-side demonstration. It does not process or verify payments, issue access codes, connect to a broker or exchange, or place live orders.</p>
          <p>The checkout screen may display payment instructions and prepare an optional message for Telegram. Nothing is submitted until you manually send that message, and doing so does not confirm payment or guarantee a license. Verify any recipient and amount independently before sending funds; cryptocurrency transfers are generally irreversible.</p>
          <p>The dashboard uses generated price movements and virtual balances. It does not connect to a broker, exchange or trading account and never places live orders.</p>
        </section>
        <section id="risk" className="scroll-mt-28">
          <h2>Risk disclaimer</h2>
          <p>Generated results are not real and do not predict anything. Nothing on this site is investment advice.</p>
          <p>Real trading of leveraged products carries a high risk of losing money. Be wary of any service that promises automated profits, asks for payment in crypto only, or adds fees after you have paid.</p>
        </section>
        <section id="privacy" className="scroll-mt-28">
          <h2>Privacy</h2>
          <p>No account or broker sign-in service is provided, and this site does not store checkout details. If you open a prepared Telegram message, it may include your transaction ID, payment details and chosen delivery contact; those details are shared only if you manually send the message and are then handled by Telegram and its recipient. Never share passwords, seed phrases or private keys.</p>
          <p>Your theme choice and dashboard settings are kept in your own browser only. This site does not use tracking cookies.</p>
          <p>Last updated: December 2026.</p>
        </section>
      </div>
    </GuidePage>
  );
}
