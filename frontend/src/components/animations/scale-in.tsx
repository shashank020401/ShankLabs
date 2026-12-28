
"use client";

import {
  motion,
  type HTMLMotionProps,
} from "motion/react";

import {
  scaleVariants,
  createTransition,
  motionTokens,
  type MotionDuration,
} from "@/config/motion";

import { useMotionPreference } from "@/hooks/use-motion-preference";

interface ScaleInProps
  extends Omit<
    HTMLMotionProps<"div">,
    | "initial"
    | "animate"
    | "whileInView"
    | "variants"
    | "transition"
    | "viewport"
  > {
  duration?: MotionDuration;
  delay?: number;
  trigger?: "mount" | "viewport";
}

export function ScaleIn({
  children,
  duration = "slow",
  delay = 0,
  trigger = "mount",
  ...props
}: ScaleInProps) {
  const { motionEnabled } = useMotionPreference();

  return (
    <motion.div
      {...props}
      variants={scaleVariants}
      initial={motionEnabled ? "hidden" : false}
      animate={
        !motionEnabled || trigger === "mount"
          ? "visible"
          : undefined
      }
      whileInView={
        motionEnabled && trigger === "viewport"
          ? "visible"
          : undefined
      }
      viewport={motionTokens.viewport}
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

export type { ScaleInProps };
