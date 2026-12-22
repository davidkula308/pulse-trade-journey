import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/hooks/use-theme";

export function ThemeSwitch({ className = "" }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const day = theme === "daylight";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={day}
      aria-label="Daylight theme"
      onClick={() => setTheme(day ? "night" : "daylight")}
      className={`flex h-8 w-[4.5rem] shrink-0 items-center rounded-full border border-primary/30 bg-primary/10 px-1 transition-colors ${className}`}
    >
      <span className={`flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform ${day ? "translate-x-[2.4rem]" : ""}`}>
        {day ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
      </span>
    </button>
  );
}
