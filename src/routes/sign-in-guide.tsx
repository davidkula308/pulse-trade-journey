import { Link, createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/site/GuidePage";

export const Route = createFileRoute("/sign-in-guide")({
  head: () => ({
    meta: [
      { title: "Sign-in guide — FlaxBot" },
      { name: "description", content: "How the sign-in preview works, step by step. Fields are locked and no account details are collected." },
      { property: "og:title", content: "FlaxBot — Sign-in guide" },
      { property: "og:description", content: "Step-by-step walkthrough of the locked sign-in preview." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SignInGuide,
});

const STEPS = [
  "Open Sign up from any download card on the home page.",
  "The Broker field shows “Preview Broker (not connected)”. No broker list is connected.",
  "Choose your Platform, for example MetaTrader 5. It only changes the label.",
  "Under Where the bot is running, pick Windows, Android, iOS, macOS or Web.",
  "Account ID and Server show locked placeholder values. You can't type into them.",
  "The Access code is locked too. Any key from checkout is a sample and cannot be redeemed.",
  "Press Enter preview. You land on the browser interface with a virtual balance.",
];

function SignInGuide() {
  return (
    <GuidePage label="Guide" title="Sign-in guide" intro="The sign-in preview in seven steps. Nothing connects to a trading account.">
      <ol className="space-y-3">
        {STEPS.map((s, i) => (
          <li key={s} className="grid grid-cols-[3rem_minmax(0,1fr)] items-start gap-3 rounded-xl border border-border bg-raised p-4">
            <span className="font-mono text-lg font-bold text-primary">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-muted-foreground">{s}</span>
          </li>
        ))}
      </ol>
      <div className="mt-8 rounded-xl border border-warn/40 bg-warn/10 p-4 text-sm">
        Good habit: never enter a real trading account number, password or access code into a site you haven't verified.
      </div>
      <Link to="/simulator" className="mt-8 inline-flex h-11 items-center rounded-lg bg-primary px-5 font-semibold text-primary-foreground hover:brightness-110">
        Open the browser preview →
      </Link>
    </GuidePage>
  );
}
