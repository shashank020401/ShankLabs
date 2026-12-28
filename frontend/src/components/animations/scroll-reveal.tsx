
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

interface ScrollRevealProps
  extends Omit<
    HTMLMotionProps<"div">,
    | "initial"
    | "animate"
    | "whileInView"
    | "variants"
    | "transition"
    | "viewport"
  > {
  direction?: MotionDirection;
  distance?: number;
  duration?: MotionDuration;
  delay?: number;
  once?: boolean;
  amount?: number | "some" | "all";
}

export function ScrollReveal({
  children,
  direction = "up",
  distance = motionTokens.distance.lg,
  duration = "enter",
  delay = 0,
  once = true,
  amount = motionTokens.viewport.amount,
  ...props
}: ScrollRevealProps) {
  const { motionEnabled } = useMotionPreference();

  return (
    <motion.div
      {...props}
      variants={createFadeVariants(direction, distance)}
      initial={motionEnabled ? "hidden" : false}
      animate={motionEnabled ? undefined : "visible"}
      whileInView={motionEnabled ? "visible" : undefined}
      viewport={{ once, amount }}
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

export type { ScrollRevealProps };
