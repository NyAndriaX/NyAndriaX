"use client";

import { useSyncExternalStore } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

// The theme lives on <html data-theme="...">, set before first paint by the script in layout.tsx.
function subscribe(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

// Light is the default theme: anything other than an explicit "dark" counts as light.
function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  return "light";
}

/**
 * Switches between the dark and the light theme and remembers the choice in this browser.
 */
export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const nextTheme: Theme = theme === "dark" ? "light" : "dark";

  const handleClick = () => {
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // Storage can be unavailable (private mode): the choice then only lasts for this visit.
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={nextTheme === "light" ? "Passer au thème clair" : "Passer au thème sombre"}
      className="!flex !h-11 !w-11 !items-center !justify-center !rounded-lg !border !border-line-strong !text-foreground !transition-colors hover:!border-accent hover:!text-accent lg:!h-9 lg:!w-9"
    >
      {nextTheme === "light" ? (
        <FiSun className="!h-[18px] !w-[18px]" aria-hidden="true" />
      ) : (
        <FiMoon className="!h-[18px] !w-[18px]" aria-hidden="true" />
      )}
    </button>
  );
}
