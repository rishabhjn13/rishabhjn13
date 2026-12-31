"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const ThemeContext = createContext({ dark: false, toggle: () => {} });
export const useTheme = () => useContext(ThemeContext);

export function ThemeRoot({ className, children }: { className: string; children: ReactNode }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    try {
      setDark(localStorage.getItem("admin-theme") === "dark");
    } catch {}
  }, []);

  const toggle = () => {
    setDark(!dark);
    try {
      localStorage.setItem("admin-theme", dark ? "light" : "dark");
    } catch {}
  };

  return (
    <ThemeContext.Provider value={{ dark, toggle }}>
      <div className={`admin-root ${className}`} data-theme={dark ? "dark" : "light"}>{children}</div>
    </ThemeContext.Provider>
  );
}
