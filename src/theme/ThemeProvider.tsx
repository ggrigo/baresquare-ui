import React, {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { cx } from "../cx";
import {
  ACCENTS,
  type Accent,
  type AccentValue,
  type ThemePref,
} from "./tokens";

/** Value exposed by {@link useTheme}. */
export interface ThemeContextValue {
  /** Current theme preference. */
  pref: ThemePref;
  /** Active brand accent. */
  accent: Accent;
  /** Whether the resolved theme is dark right now (pref, or system when `auto`). */
  resolvedDark: boolean;
  /** Set the theme preference. */
  setPref: (pref: ThemePref) => void;
  /** Set the active brand accent. */
  setAccent: (accent: Accent) => void;
}

const fallback: ThemeContextValue = {
  pref: "auto",
  accent: "purple",
  resolvedDark: false,
  setPref: () => {},
  setAccent: () => {},
};

const ThemeContext = createContext<ThemeContextValue>(fallback);

/** Read the current theme + accent and the setters. Returns inert defaults when
 *  used outside a {@link ThemeProvider}, so toggles never crash in isolation. */
export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}

function systemDark(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function accentVars(a: AccentValue, dark: boolean): React.CSSProperties {
  return {
    // accent depends on theme + accent family
    ["--bsq-accent" as string]: dark ? a.fillD : a.fillL,
    ["--bsq-accent-ink" as string]: dark ? a.inkD : a.inkL,
    // literal light/dark of the active accent, for dual-value swatch cards
    ["--bsq-acc-fill-l" as string]: a.fillL,
    ["--bsq-acc-fill-d" as string]: a.fillD,
    ["--bsq-acc-ink-l" as string]: a.inkL,
    ["--bsq-acc-ink-d" as string]: a.inkD,
  };
}

/** Props for {@link ThemeProvider}. */
export interface ThemeProviderProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  /** Initial theme preference. @default 'auto' */
  pref?: ThemePref;
  /** Initial brand accent. @default 'purple' */
  accent?: Accent;
  /** Paint the full brand canvas (background + page padding) on the wrapper. @default false */
  surface?: boolean;
  /** Persist preference + accent to localStorage across reloads. @default false */
  persist?: boolean;
}

const LS_PREF = "bsq_theme_pref";
const LS_ACCENT = "bsq_accent";

/** Wraps a subtree in the Baresquare theme: sets the palette via `data-bsq-theme`,
 *  applies the active accent's CSS variables, and provides {@link useTheme} to
 *  descendant controls ({@link ThemeToggle}, {@link AccentSwitcher}). Components are
 *  already styled in light / purple without it — the provider adds dark mode and
 *  accent switching. */
export function ThemeProvider({
  pref: prefProp = "auto",
  accent: accentProp = "purple",
  surface = false,
  persist = false,
  className,
  style,
  children,
  ...rest
}: ThemeProviderProps) {
  const [pref, setPrefState] = useState<ThemePref>(prefProp);
  const [accent, setAccentState] = useState<Accent>(accentProp);
  const [resolvedDark, setResolvedDark] = useState<boolean>(() =>
    prefProp === "dark" ? true : prefProp === "light" ? false : systemDark()
  );

  // hydrate from storage once on mount
  useEffect(() => {
    if (!persist || typeof window === "undefined") return;
    try {
      const p = window.localStorage.getItem(LS_PREF) as ThemePref | null;
      const a = window.localStorage.getItem(LS_ACCENT) as Accent | null;
      if (p) setPrefState(p);
      if (a && a in ACCENTS) setAccentState(a);
    } catch {
      /* storage may be unavailable */
    }
  }, [persist]);

  // keep resolvedDark in sync with pref + the system, and follow the system in auto
  useEffect(() => {
    if (pref === "dark") return void setResolvedDark(true);
    if (pref === "light") return void setResolvedDark(false);
    setResolvedDark(systemDark());
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => setResolvedDark(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [pref]);

  const setPref = useCallback(
    (next: ThemePref) => {
      setPrefState(next);
      if (persist && typeof window !== "undefined") {
        try {
          window.localStorage.setItem(LS_PREF, next);
        } catch {
          /* ignore */
        }
      }
    },
    [persist]
  );

  const setAccent = useCallback(
    (next: Accent) => {
      setAccentState(next);
      if (persist && typeof window !== "undefined") {
        try {
          window.localStorage.setItem(LS_ACCENT, next);
        } catch {
          /* ignore */
        }
      }
    },
    [persist]
  );

  const ctx = useMemo<ThemeContextValue>(
    () => ({ pref, accent, resolvedDark, setPref, setAccent }),
    [pref, accent, resolvedDark, setPref, setAccent]
  );

  const vars = accentVars(ACCENTS[accent] ?? ACCENTS.purple, resolvedDark);

  return (
    <ThemeContext.Provider value={ctx}>
      <div
        className={cx("bsq-root", surface && "bsq-root--surface", className)}
        data-bsq-theme={pref === "auto" ? undefined : pref}
        style={{ ...vars, ...style }}
        {...rest}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
