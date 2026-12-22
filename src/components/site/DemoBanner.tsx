import { FlaskConical } from "lucide-react";

/** Always-visible notice that this whole site is a simulation. */
export function DemoBanner() {
  return (
    <div role="note" aria-label="Demo notice" className="relative z-50 bg-warn text-warn-foreground">
      <div className="demo-stripes h-1 w-full opacity-60" />
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-1.5 text-center text-xs font-semibold sm:text-sm">
        <FlaskConical className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          DEMO SIMULATOR — not a real product. No real trading, no real payments, no downloads. All prices and results are simulated.
        </span>
      </div>
    </div>
  );
}
