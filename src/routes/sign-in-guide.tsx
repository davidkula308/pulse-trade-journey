import { Link, createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/site/GuidePage";

export const Route = createFileRoute("/sign-in-guide")({
  head: () => ({
    meta: [
      { title: "Sign-in guide — FlaxBot" },
      { name: "description", content: "Broker sign-in is unavailable because no broker connection is configured." },
      { property: "og:title", content: "FlaxBot — Sign-in guide" },
      { property: "og:description", content: "Broker sign-in is not currently connected." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SignInGuide,
});

function SignInGuide() {
  return (
    <GuidePage label="Guide" title="Sign-in guide" intro="Broker sign-in is not available because no broker connection is configured.">
      <div className="mt-8 rounded-xl border border-warn/40 bg-warn/10 p-4 text-sm">
        This site does not accept or store trading account credentials. Do not enter account passwords, access codes, or private keys here.
      </div>
      <Link to="/simulator" className="mt-8 inline-flex h-11 items-center rounded-lg bg-primary px-5 font-semibold text-primary-foreground hover:brightness-110">
        Open the trading dashboard →
      </Link>
    </GuidePage>
  );
}
