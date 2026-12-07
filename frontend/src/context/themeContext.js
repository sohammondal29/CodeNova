import { createContext, useContext } from "react";

export const THEME_STORAGE_KEY = "codenova-theme";

export const DAISY_THEMES = {
  dark: "forest",
  light: "bright",
};

export const ThemeContext = createContext({
  mode: "dark",
  isDark: true,
  toggleTheme: () => {},
  setMode: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}
