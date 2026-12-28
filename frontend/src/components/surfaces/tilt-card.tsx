
"use client";

import type {
  ComponentProps,
  PointerEvent,
} from "react";

import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

import { cn } from "@/lib/utils";
import { MOTION_SPRING } from "@/constants/motion";

import {
  Surface,
  type SurfaceProps,
} from "./surface";

export interface TiltCardProps
  extends SurfaceProps {
  maxTilt?: number;
  disabled?: boolean;
  wrapperClassName?: string;
}

export function TiltCard({
  maxTilt = 5,
  disabled = false,
  wrapperClassName,
  children,
  className,
  ...props
}: TiltCardProps) {
  const reducedMotion = useReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springX = useSpring(
    rotateX,
    MOTION_SPRING.gentle,
  );

  const springY = useSpring(
    rotateY,
    MOTION_SPRING.gentle,
  );

  const enabled =
    !disabled && reducedMotion === false;

  const tiltLimit = Math.min(
    Math.max(maxTilt, 0),
    10,
  );

  function resetTilt() {
    rotateX.set(0);
    rotateY.set(0);
  }

  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>,
  ) {
    if (!enabled || event.pointerType === "touch") {
      return;
    }

    const rect =
      event.currentTarget.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

    const x = Math.min(
      1,
      Math.max(
        0,
        (event.clientX - rect.left) / rect.width,
      ),
    );

    const y = Math.min(
      1,
      Math.max(
        0,
        (event.clientY - rect.top) / rect.height,
      ),
    );

    rotateX.set((0.5 - y) * tiltLimit * 2);
    rotateY.set((x - 0.5) * tiltLimit * 2);
  }

  const motionStyle: ComponentProps<
    typeof motion.div
  >["style"] = {
    rotateX: enabled ? springX : 0,
    rotateY: enabled ? springY : 0,
    transformStyle: "preserve-3d",
  };

  return (
    <div
      className={cn(
        "min-w-0",
        wrapperClassName,
      )}
      style={{
        perspective:
          "var(--surface-tilt-perspective)",
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
    >
      <motion.div
        initial={false}
        style={motionStyle}
        className="h-full min-w-0"
      >
        <Surface
          {...props}
          className={cn(
            "h-full",
            className,
          )}
        >
          {children}
        </Surface>
      </motion.div>
    </div>
  );
}
