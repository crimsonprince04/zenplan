import { type ReactNode, useEffect } from "react";
import { useAppStore } from "../store/useAppStore";

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const theme = useAppStore((s) => s.theme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.setAttribute("color-scheme", "dark");
    } else {
      root.classList.remove("dark");
      root.setAttribute("color-scheme", "light");
    }
  }, [theme]);

  return <>{children}</>;
}
