import type { ReactNode } from "react";

import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { TelegramSupportButton } from "./TelegramSupport";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <TelegramSupportButton />
    </div>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <span className="font-mono text-xs uppercase tracking-widest text-primary">{children}</span>;
}
