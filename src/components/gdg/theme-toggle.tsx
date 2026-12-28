/* From Uiverse.io by Yaya12085 - https://uiverse.io/Yaya12085/bright-dolphin-91
   MIT License, Copyright (c) Yaya12085 (Yaya Mohamed) */
"use client";

import styles from "./theme-toggle.module.css";
import { useTheme } from "@/components/gdg/theme-provider";
import { cn } from "@/lib/utils";

type ThemeToggleProps = {
  readonly className?: string;
  readonly showLabel?: boolean;
};

export function ThemeToggle({
  className,
  showLabel = false,
}: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      onClick={toggleTheme}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        styles.toggle,
        "inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-3 focus-visible:outline-none",
        className
      )}
    >
      <span className={styles.track} aria-hidden="true" />
      {showLabel && (
        <span className="text-[11.5px] font-semibold tracking-[0.12em] uppercase">
          Dark mode
        </span>
      )}
    </button>
  );
}
