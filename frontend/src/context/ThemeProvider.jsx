import { useCallback, useEffect, useState } from "react";
import { DAISY_THEMES, THEME_STORAGE_KEY, ThemeContext } from "./themeContext";

function getInitialThemeMode() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(getInitialThemeMode);

  useEffect(() => {
    const daisyTheme = DAISY_THEMES[mode] || DAISY_THEMES.dark;
    document.documentElement.setAttribute("data-theme", daisyTheme);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [mode]);

  const toggleTheme = useCallback(() => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        mode,
        isDark: mode === "dark",
        toggleTheme,
        setMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
