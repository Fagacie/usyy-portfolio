import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { Toaster } from "sonner";

export type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);
const STORAGE_KEY = "portfolio-theme";

const THEME_COLORS: Record<Theme, string> = {
  dark: "#0B0F17",
  light: "#F8FAFC",
};

function getInitialTheme(): Theme {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") {
      return attr;
    }
  }
  if (typeof window !== "undefined") {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
  }
  return "dark";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]',
    );
    if (metaTheme) {
      metaTheme.setAttribute("content", THEME_COLORS[theme]);
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
      <Toaster
        theme={theme}
        position="bottom-right"
        toastOptions={{
          style: {
            background: "var(--bg-surface)",
            border: "1px solid var(--border-subtle)",
            color: "var(--text-primary)",
          },
        }}
      />
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-fg transition-colors hover:border-line-strong hover:bg-surface-hover"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isLight ? (
          <motion.span
            key="moon"
            initial={
              prefersReducedMotion ? false : { rotate: -90, opacity: 0, scale: 0.7 }
            }
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { rotate: 90, opacity: 0, scale: 0.7 }
            }
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="flex items-center justify-center"
          >
            <Moon size={15} aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            initial={
              prefersReducedMotion ? false : { rotate: 90, opacity: 0, scale: 0.7 }
            }
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { rotate: -90, opacity: 0, scale: 0.7 }
            }
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="flex items-center justify-center"
          >
            <Sun size={15} aria-hidden="true" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
