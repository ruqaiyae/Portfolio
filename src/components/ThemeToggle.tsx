"use client";
// "use client" means this runs in the visitor's browser, because it
// responds to clicks and saves the visitor's choice.

import { MoonIcon, SunIcon } from "./icons";

export function ThemeToggle({ className = "" }: { className?: string }) {
  function toggle() {
    // Adds class="dark" to <html> if it's missing, removes it if present.
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      // Remember the choice for the next visit (read by the script in layout.tsx).
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Some browsers block storage in private mode; the toggle still works.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark mode"
      className={`flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-muted hover:text-foreground ${className}`}
    >
      {/* Both icons are always in the page; CSS shows the right one, so
          the button never flickers while the page loads. */}
      <MoonIcon className="size-5 dark:hidden" />
      <SunIcon className="hidden size-5 dark:block" />
    </button>
  );
}
