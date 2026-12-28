"use client";

import { Toggle } from "@/components/app/ui";
import { useTheme } from "@/components/theme/theme-provider";

/** Controlled dark-mode switch for the Profile screen. */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Toggle
      checked={theme === "dark"}
      onChange={toggleTheme}
      label="Toggle dark mode"
    />
  );
}
