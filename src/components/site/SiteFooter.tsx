import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

import { DemoPill, LogoMark } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-raised">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[2fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-2 font-bold">
            <LogoMark /> Scalper Sim <DemoPill />
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            A design demo of a micro-reversal scalping product. The engine, prices and results on this site are simulated in your browser and connect to nothing.
          </p>
        </div>
        <FooterCol title="Product">
          <Link to="/" hash="features">Features</Link>
          <Link to="/" hash="how">How It Works</Link>
          <Link to="/" hash="strategy">Strategy</Link>
          <Link to="/" hash="download">Downloads</Link>
          <Link to="/" hash="pricing">Pricing</Link>
        </FooterCol>
        <FooterCol title="Guides">
          <Link to="/simulator">Simulator</Link>
          <Link to="/sign-in-guide">Sign-in guide</Link>
          <Link to="/settings-overview">Settings overview</Link>
          <Link to="/checkout">Demo checkout</Link>
        </FooterCol>
        <FooterCol title="Legal">
          <Link to="/terms">Demo terms</Link>
          <Link to="/terms" hash="risk">Risk disclaimer</Link>
          <Link to="/terms" hash="privacy">Privacy</Link>
        </FooterCol>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl space-y-2 px-4 py-6 text-xs text-hint sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Scalper Sim — demonstration site only. Not a real product or service.</p>
          <p>Nothing here is financial advice. Simulated results do not represent real trading. Real trading carries significant risk of loss.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="font-mono text-xs uppercase tracking-widest text-hint">{title}</h3>
      <div className="mt-4 flex flex-col gap-2.5 text-sm text-muted-foreground [&_a:hover]:text-foreground">{children}</div>
    </div>
  );
}
