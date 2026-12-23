import { MessageCircle } from "lucide-react";

export const TELEGRAM_SUPPORT_URL = "https://t.me/FLUX_BOT_ADMIN";

export function TelegramSupportCard() {
  return (
    <section className="rounded-2xl border border-border bg-raised p-5" aria-labelledby="telegram-support-title">
      <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary">Need help?</p>
      <h2 id="telegram-support-title" className="mt-2 font-bold">Talk to us on Telegram</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Questions about checkout or activation? We will never ask for your password, seed phrase or private key.
      </p>
      <a
        href={TELEGRAM_SUPPORT_URL}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
      >
        <MessageCircle className="h-4 w-4" /> @FLUX_BOT_ADMIN
      </a>
    </section>
  );
}

export function TelegramSupportButton() {
  return (
    <a
      href={TELEGRAM_SUPPORT_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Telegram support @FLUX_BOT_ADMIN"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 rounded-xl border border-primary/50 bg-raised px-3 py-2.5 text-left shadow-xl transition hover:border-primary hover:bg-accent"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <MessageCircle className="h-5 w-5" />
      </span>
      <span className="pr-1">
        <span className="block text-xs font-bold">Telegram support</span>
        <span className="block text-[10px] text-muted-foreground">@FLUX_BOT_ADMIN</span>
      </span>
    </a>
  );
}
