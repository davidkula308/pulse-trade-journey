import type { ReactNode } from "react";

import { DemoPill } from "./Logo";
import { PageShell, SectionLabel } from "./PageShell";

export function GuidePage({ label, title, intro, children }: { label: string; title: string; intro: string; children: ReactNode }) {
  return (
    <PageShell>
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-2">
            <SectionLabel>{label}</SectionLabel>
            <DemoPill />
          </div>
          <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{intro}</p>
          <div className="mt-10">{children}</div>
        </div>
      </section>
    </PageShell>
  );
}
