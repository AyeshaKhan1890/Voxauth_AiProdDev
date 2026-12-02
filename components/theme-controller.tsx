"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export type VoxauthTheme = "light" | "dark";

const STORAGE_KEY = "voxauth-theme";

export const themePalettes: Record<
  VoxauthTheme,
  { primary: string; secondary: string; tertiary: string; label: string; additive: boolean }
> = {
  dark: { primary: "#59f3e5", secondary: "#8b7cff", tertiary: "#f46fc8", label: "Dark", additive: true },
  light: { primary: "#0d8f84", secondary: "#5b4bd1", tertiary: "#c2308f", label: "Light", additive: false },
};

function isTheme(value: unknown): value is VoxauthTheme {
  return value === "light" || value === "dark";
}

export function useVoxauthTheme() {
  const [theme, setThemeState] = useState<VoxauthTheme>("dark");

  useEffect(() => {
    const syncTheme = (event: Event) => {
      const next = (event as CustomEvent<VoxauthTheme>).detail;
      if (isTheme(next)) setThemeState(next);
    };
    window.addEventListener("voxauth-theme-change", syncTheme);
    const frame = window.requestAnimationFrame(() => {
      let stored: string | null = null;
      try {
        stored = window.localStorage.getItem(STORAGE_KEY);
      } catch {
        // Storage can be unavailable (private mode); fall back to the default.
      }
      const current = document.documentElement.dataset.theme;
      const valid: VoxauthTheme = isTheme(stored) ? stored : isTheme(current) ? current : "dark";
      setThemeState(valid);
      document.documentElement.dataset.theme = valid;
    });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("voxauth-theme-change", syncTheme);
    };
  }, []);

  function setTheme(next: VoxauthTheme) {
    setThemeState(next);
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures; the choice still applies for this visit.
    }
    window.dispatchEvent(new CustomEvent<VoxauthTheme>("voxauth-theme-change", { detail: next }));
  }

  return { theme, setTheme, palette: themePalettes[theme] };
}

const options = [
  { key: "light", Icon: Sun },
  { key: "dark", Icon: Moon },
] as const;

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = useVoxauthTheme();

  return (
    <div
      className={`theme-switcher ${compact ? "theme-switcher-compact" : ""}`}
      role="group"
      aria-label="Color mode"
    >
      {options.map(({ key, Icon }) => {
        const item = themePalettes[key];
        return (
          <button
            key={key}
            type="button"
            className={theme === key ? "active" : ""}
            onClick={() => setTheme(key)}
            aria-label={`Use ${item.label.toLowerCase()} mode`}
            aria-pressed={theme === key}
            title={`${item.label} mode`}
          >
            <Icon size={17} />
            {!compact && <span>{item.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
