import { useCallback, useEffect, useState } from "react";

export type Theme = "night" | "daylight";
const KEY = "scalper-sim-theme";

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>("night");

  useEffect(() => {
    const saved = window.localStorage.getItem(KEY);
    if (saved === "daylight" || saved === "night") setThemeState(saved);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "daylight") root.setAttribute("data-theme", "daylight");
    else root.removeAttribute("data-theme");
  }, [theme]);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    window.localStorage.setItem(KEY, t);
  }, []);

  return { theme, setTheme };
}
