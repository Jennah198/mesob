"use client";

import { Moon, Sun } from "lucide-react";
import { type MouseEvent, useState } from "react";
import { flushSync } from "react-dom";

type Theme = "light" | "dark";

const applyTheme = (theme: Theme) => {
  document.documentElement.classList.toggle("dark", theme === "dark");
  try {
    localStorage.setItem("theme", theme);
  } catch {}
};

/**
 * Circle-blur theme toggle using the View Transitions API.
 * Expands the new theme out from the button with a soft blur, matching
 * the existing `.dark` class and `localStorage.theme` setup without extra deps.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const [label, setLabel] = useState("Switch between light and dark");

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const isDark = root.classList.contains("dark");
    const next: Theme = isDark ? "light" : "dark";
    const nextLabel = next === "dark" ? "Switch to light mode" : "Switch to dark mode";

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("startViewTransition" in document)) {
      applyTheme(next);
      setLabel(nextLabel);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.round(rect.left + rect.width / 2);
    const y = Math.round(rect.top + rect.height / 2);
    root.style.setProperty("--theme-vt-origin", `${x}px ${y}px`);
    root.dataset.themeVt = "circle-blur";

    const vt = (
      document as Document & {
        startViewTransition(cb: () => void): { finished: Promise<void> };
      }
    ).startViewTransition(() => {
      flushSync(() => {
        applyTheme(next);
        setLabel(nextLabel);
      });
    });

    vt.finished.finally(() => {
      delete root.dataset.themeVt;
      root.style.removeProperty("--theme-vt-origin");
    });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      className={`row text-soft relative grid size-11 place-items-center overflow-hidden ${className}`}
    >
      <Sun
        className="theme-icon col-start-1 row-start-1 size-[1.125rem] scale-25 opacity-0 blur-[2px] dark:scale-100 dark:opacity-100 dark:blur-none"
        aria-hidden
      />
      <Moon
        className="theme-icon col-start-1 row-start-1 size-[1.125rem] scale-100 opacity-100 blur-none dark:scale-25 dark:opacity-0 dark:blur-[2px]"
        aria-hidden
      />
    </button>
  );
}
