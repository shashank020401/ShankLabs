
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

interface StaggerItemProps
  extends Omit<
    HTMLMotionProps<"div">,
    "initial" | "animate" | "variants" | "transition"
  > {
  direction?: MotionDirection;
  distance?: number;
  duration?: MotionDuration;
}

export function StaggerItem({
  children,
  direction = "up",
  distance = motionTokens.distance.md,
  duration = "slow",
  ...props
}: StaggerItemProps) {
  const { motionEnabled } = useMotionPreference();

  return (
    <motion.div
      {...props}
      variants={
        motionEnabled
          ? createFadeVariants(direction, distance)
          : {
              hidden: { opacity: 1, x: 0, y: 0 },
              visible: { opacity: 1, x: 0, y: 0 },
            }
      }
      transition={
        motionEnabled
          ? createTransition(duration)
          : { duration: 0 }
      }
    >
      {children}
    </motion.div>
  );
}

export type { StaggerItemProps };
