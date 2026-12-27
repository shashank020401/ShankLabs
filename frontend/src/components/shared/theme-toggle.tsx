
"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

const subscribe = () => () => {};

export function ThemeToggle() {
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  const { resolvedTheme, setTheme } = useTheme();
  const reduceMotion = useReducedMotion();

  const isDark = resolvedTheme === "dark";

  const buttonClassName =
    "relative inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-border bg-surface text-accent-text transition-colors duration-normal hover:border-accent-text hover:bg-surface-elevated";

  if (!mounted) {
    return (
      <button
        type="button"
        disabled
        aria-label="Loading theme"
        className={buttonClassName}
      >
        <span className="h-5 w-5" />
      </button>
    );
  }

  return (
    <motion.button
      type="button"
      aria-label={
        isDark
          ? "Switch to light theme"
          : "Switch to dark theme"
      }
      title={
        isDark
          ? "Switch to light theme"
          : "Switch to dark theme"
      }
      onClick={() => setTheme(isDark ? "light" : "dark")}
      whileHover={reduceMotion ? undefined : { scale: 1.06 }}
      whileTap={reduceMotion ? undefined : { scale: 0.92 }}
      className={buttonClassName}
    >
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={isDark ? "moon" : "sun"}
          initial={
            reduceMotion
              ? false
              : { opacity: 0, rotate: -90, scale: 0.5 }
          }
          animate={{
            opacity: 1,
            rotate: 0,
            scale: 1,
          }}
          exit={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, rotate: 90, scale: 0.5 }
          }
          transition={{
            duration: reduceMotion ? 0 : 0.15,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-flex items-center justify-center"
        >
          {isDark ? (
            <Moon size={20} aria-hidden="true" />
          ) : (
            <Sun size={20} aria-hidden="true" />
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
