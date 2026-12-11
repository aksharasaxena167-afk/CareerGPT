import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api, getToken, getUser, setSession } from "../services/api.js";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => localStorage.getItem("careergpt_theme") || getUser()?.theme || "light");
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem("careergpt_theme", theme); }, [theme]);
  async function setTheme(next, save = Boolean(getToken())) {
    setThemeState(next);
    if (save) {
      try { const data = await api("/auth/profile", { method: "PUT", body: { theme: next } }); setSession(data.token, data.user); }
      catch { /* keep the local preference if the profile update is temporarily unavailable */ }
    }
  }
  const value = useMemo(() => ({ theme, setTheme }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() { return useContext(ThemeContext); }

export function ThemeToggle({ compact = false }) {
  const { theme, setTheme } = useTheme();
  const next = theme === "light" ? "dark" : "light";
  return <button type="button" aria-label={`Switch to ${next} mode`} onClick={() => setTheme(next)} className={`theme-toggle rounded-lg border px-3 py-2 text-sm transition ${compact ? "" : "font-medium"}`}>
    <span aria-hidden="true">{theme === "light" ? "🌙" : "☀️"}</span><span className="ml-2 hidden sm:inline">{theme === "light" ? "Dark mode" : "Light mode"}</span>
  </button>;
}
