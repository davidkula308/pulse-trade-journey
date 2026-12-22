import { useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Lock, MonitorPlay } from "lucide-react";


import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { DemoPill } from "./Logo";

const PLATFORMS = ["MetaTrader 4", "MetaTrader 5", "cTrader"] as const;
const WHERE = ["Windows", "Android", "iOS", "macOS", "Web"] as const;

type Props = { open: boolean; onOpenChange: (open: boolean) => void; initialWhere?: string };

/**
 * Demo sign-in. It never accepts real broker details: the account fields are locked
 * to placeholder values and the button simply opens the browser simulator.
 */
export function DemoSignUpDialog({ open, onOpenChange, initialWhere }: Props) {
  const navigate = useNavigate();
  const [platform, setPlatform] = useState<string>("MetaTrader 5");
  const [where, setWhere] = useState<string>(initialWhere ?? "Web");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md border-border bg-raised sm:rounded-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            Sign up <DemoPill />
          </DialogTitle>
          <DialogDescription>
            This is a simulated sign-in. No broker connection is made and no details are collected.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <Field label="Broker">
            <div className="flex h-10 items-center rounded-lg border border-input bg-background px-3 text-sm text-muted-foreground">
              Demo Broker Ltd (simulated)
            </div>
          </Field>
          <Field label="Platform">
            <Select value={platform} onValueChange={setPlatform}>
              <SelectTrigger className="h-10 rounded-lg bg-background" aria-label="Platform">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PLATFORMS.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field label="Where the bot is running">
            <div className="grid grid-cols-5 gap-1.5">
              {WHERE.map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setWhere(w)}
                  aria-pressed={where === w}
                  className={`rounded-lg border px-1 py-2 text-xs transition ${where === w ? "border-primary bg-primary/10 text-foreground" : "border-input text-muted-foreground hover:text-foreground"}`}
                >
                  {w}
                </button>
              ))}
            </div>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <LockedField label="Account ID" value="DEMO-000000" />
            <LockedField label="Server" value="Demo-Sim-01" />
          </div>
          <LockedField label="Access code" value="SIM-DEMO-KEY" />
          <p className="rounded-lg border border-warn/40 bg-warn/10 px-3 py-2 text-xs text-foreground">
            Fields are locked in this demo. Never type real account numbers, passwords or access codes into a site you don't fully trust.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onOpenChange(false);
            void navigate({ to: "/simulator" });
          }}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary font-semibold text-primary-foreground transition hover:brightness-110"
        >
          <MonitorPlay className="h-4 w-4" /> Enter simulator ({platform} · {where})
        </button>
      </DialogContent>
    </Dialog>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      {children}
    </div>
  );
}

function LockedField({ label, value }: { label: string; value: string }) {
  return (
    <Field label={label}>
      <div className="flex h-10 items-center justify-between rounded-lg border border-dashed border-input bg-background/60 px-3 font-mono text-xs text-hint">
        {value}
        <Lock className="h-3.5 w-3.5" aria-label="Locked" />
      </div>
    </Field>
  );
}
