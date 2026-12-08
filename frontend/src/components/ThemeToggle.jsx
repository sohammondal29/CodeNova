import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "../context/themeContext";

function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="btn btn-ghost h-9 w-9 p-0 border border-base-content/15 bg-base-200/60 sm:btn-sm sm:h-8 sm:w-24 sm:px-3 sm:border-transparent sm:bg-transparent justify-center gap-2 rounded-xl sm:rounded-lg shrink-0"
      aria-label={isDark ? "Switch to bright mode" : "Switch to dark mode"}
      title={isDark ? "Switch to bright mode" : "Switch to dark mode"}
    >
      {isDark ? (
        <>
          <SunIcon className="size-5 sm:size-4 text-warning" />
          <span className="hidden sm:inline">Bright</span>
        </>
      ) : (
        <>
          <MoonIcon className="size-5 sm:size-4 text-primary" />
          <span className="hidden sm:inline">Dark</span>
        </>
      )}
    </button>
  );
}

export default ThemeToggle;
