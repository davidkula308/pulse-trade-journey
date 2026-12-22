/** Always-visible notice explaining which prototype features are not live. */
export function DemoBanner() {
  return (
    <div role="note" aria-label="Prototype notice" className="relative z-50 bg-warn text-warn-foreground">
      <div className="prototype-stripes h-1 w-full opacity-60" />
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-1.5 text-center text-xs font-semibold sm:text-sm">
        <span>
          PROTOTYPE PREVIEW — no live trading, broker connection, payments, or downloads. Prices and outcomes are illustrative only.
        </span>
      </div>
    </div>
  );
}
