
"use client";

import type { PointerEvent } from "react";

import { cn } from "@/lib/utils";

import {
  InteractiveCard,
  type InteractiveCardProps,
} from "./interactive-card";

export interface SpotlightCardProps
  extends InteractiveCardProps {
  spotlight?: boolean;
}

export function SpotlightCard({
  spotlight = true,
  children,
  className,
  onPointerMove,
  ...props
}: SpotlightCardProps) {
  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>,
  ) {
    onPointerMove?.(event);

    if (
      !spotlight ||
      event.pointerType === "touch" ||
      window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches
    ) {
      return;
    }

    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();

    element.style.setProperty(
      "--spotlight-x",
      `${event.clientX - rect.left}px`,
    );

    element.style.setProperty(
      "--spotlight-y",
      `${event.clientY - rect.top}px`,
    );
  }

  return (
    <InteractiveCard
      {...props}
      onPointerMove={handlePointerMove}
      className={cn(
        "group/spotlight isolate",
        className,
      )}
    >
      {spotlight && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0",
            "rounded-[inherit] surface-spotlight",
            "opacity-0 transition-opacity",
            "duration-normal ease-shank",
            "group-hover/spotlight:opacity-100",
            "motion-reduce:hidden",
          )}
        />
      )}

      <div className="relative z-10 min-w-0">
        {children}
      </div>
    </InteractiveCard>
  );
}
