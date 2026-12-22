import { useNavigate } from "@tanstack/react-router";
import { MonitorPlay } from "lucide-react";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

type Props = { open: boolean; onOpenChange: (open: boolean) => void; initialWhere?: string };

export function SignInUnavailableDialog({ open, onOpenChange, initialWhere }: Props) {
  const navigate = useNavigate();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md border-border bg-raised sm:rounded-2xl">
        <DialogHeader>
          <DialogTitle>Sign in</DialogTitle>
          <DialogDescription>
            Broker sign-in is not available. This site is not connected to a broker, and account details are not collected.
          </DialogDescription>
        </DialogHeader>

        {initialWhere && <p className="text-sm text-muted-foreground">Selected device: {initialWhere}</p>}

        <button
          type="button"
          onClick={() => {
            onOpenChange(false);
            void navigate({ to: "/simulator" });
          }}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary font-semibold text-primary-foreground transition hover:brightness-110"
        >
          <MonitorPlay className="h-4 w-4" /> Open trading dashboard
        </button>
      </DialogContent>
    </Dialog>
  );
}