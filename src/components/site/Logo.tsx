export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" className="fill-primary/15" />
      <path d="M6 21 L12 14 L16 18 L22 9 L26 12" fill="none" className="stroke-primary" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="8" y="23" width="3" height="4" rx="1" className="fill-up" />
      <rect x="14.5" y="21" width="3" height="6" rx="1" className="fill-down" />
      <rect x="21" y="22" width="3" height="5" rx="1" className="fill-up" />
    </svg>
  );
}
