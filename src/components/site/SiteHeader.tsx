import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

import { DemoPill, LogoMark } from "./Logo";
import { ThemeSwitch } from "./ThemeSwitch";
import { Ticker } from "./Ticker";

const NAV = [
  { label: "How It Works", hash: "how" },
  { label: "Features", hash: "features" },
  { label: "Strategy", hash: "strategy" },
  { label: "Pricing", hash: "pricing" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-2 font-bold tracking-tight">
          <LogoMark />
          <span>FlaxBot</span>
          <DemoPill />
        </Link>
        <nav className="mx-auto hidden items-center gap-7 text-sm text-muted-foreground lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.hash} to="/" hash={n.hash} className="transition-colors hover:text-foreground">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto hidden items-center gap-4 lg:flex">
          <ThemeSwitch />
          <Link to="/" hash="download" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Free Download
          </Link>
          <Link to="/checkout" className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:brightness-110">
            Get License / Access Key
          </Link>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="ml-auto rounded-lg p-2 text-muted-foreground hover:text-foreground lg:hidden" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent side="right" className="w-72 border-border bg-raised">
            <SheetTitle className="flex items-center gap-2">
              FlaxBot <DemoPill />
            </SheetTitle>
            <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile">
              {NAV.map((n) => (
                <Link key={n.hash} to="/" hash={n.hash} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-accent hover:text-foreground">
                  {n.label}
                </Link>
              ))}
              <Link to="/" hash="download" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-accent hover:text-foreground">
                Free Download
              </Link>
              <Link to="/checkout" onClick={() => setOpen(false)} className="mt-3 rounded-lg bg-primary px-3 py-2.5 text-center font-semibold text-primary-foreground">
                Get License / Access Key
              </Link>
            </nav>
            <div className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
              <ThemeSwitch /> Daylight theme
            </div>
          </SheetContent>
        </Sheet>
      </div>
      <Ticker />
    </header>
  );
}
