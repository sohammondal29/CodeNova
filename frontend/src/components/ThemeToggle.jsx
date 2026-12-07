import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "../context/themeContext";

function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="btn btn-ghost btn-sm w-9 sm:w-24 justify-center gap-2 rounded-lg shrink-0"
      aria-label={isDark ? "Switch to bright mode" : "Switch to dark mode"}
      title={isDark ? "Switch to bright mode" : "Switch to dark mode"}
    >
      {isDark ? (
        <>
          <SunIcon className="size-4 text-warning" />
          <span className="hidden sm:inline">Bright</span>
        </>
      ) : (
        <>
          <MoonIcon className="size-4 text-primary" />
          <span className="hidden sm:inline">Dark</span>
        </>
      )}
    </button>
  );
}

export default ThemeToggle;
