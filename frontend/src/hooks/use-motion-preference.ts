
"use client";

import { useSyncExternalStore } from "react";

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia(MOTION_QUERY);

  mediaQuery.addEventListener("change", onStoreChange);

  return () => {
    mediaQuery.removeEventListener("change", onStoreChange);
  };
}

function getSnapshot(): boolean {
  return window.matchMedia(MOTION_QUERY).matches;
}

function getServerSnapshot(): null {
  return null;
}

export function useMotionPreference() {
  const preference = useSyncExternalStore<boolean | null>(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const isReady = preference !== null;

  return {
    isReady,
    reducedMotion: preference === true,
    motionEnabled: preference === false,
  };
}
