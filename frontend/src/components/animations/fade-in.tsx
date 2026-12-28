
"use client";

import {
  motion,
  type HTMLMotionProps,
} from "motion/react";

import {
  createFadeVariants,
  createTransition,
  motionTokens,
  type MotionDirection,
  type MotionDuration,
} from "@/config/motion";

import { useMotionPreference } from "@/hooks/use-motion-preference";

interface FadeInProps
  extends Omit<
    HTMLMotionProps<"div">,
    "initial" | "animate" | "variants" | "transition"
  > {
  direction?: MotionDirection;
  distance?: number;
  duration?: MotionDuration;
  delay?: number;
}

export function FadeIn({
  children,
  direction = "up",
  distance = motionTokens.distance.md,
  duration = "enter",
  delay = 0,
  ...props
}: FadeInProps) {
  const { motionEnabled } = useMotionPreference();

  return (
    <motion.div
      {...props}
      variants={createFadeVariants(direction, distance)}
      initial={motionEnabled ? "hidden" : false}
      animate="visible"
      transition={
        motionEnabled
          ? createTransition(duration, delay)
          : { duration: 0 }
      }
    >
      {children}
    </motion.div>
  );
}

export type { FadeInProps };
