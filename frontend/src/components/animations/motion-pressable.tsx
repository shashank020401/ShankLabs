
"use client";

import {
  motion,
  type HTMLMotionProps,
} from "motion/react";

import {
  createTransition,
  motionTokens,
} from "@/config/motion";

import { useMotionPreference } from "@/hooks/use-motion-preference";

interface MotionPressableProps
  extends Omit<
    HTMLMotionProps<"button">,
    "whileHover" | "whileTap" | "transition"
  > {
  hoverScale?: number;
  pressScale?: number;
}

export function MotionPressable({
  children,
  hoverScale = motionTokens.scale.hover,
  pressScale = motionTokens.scale.press,
  disabled,
  type = "button",
  ...props
}: MotionPressableProps) {
  const { motionEnabled } = useMotionPreference();

  const interactive = motionEnabled && !disabled;

  return (
    <motion.button
      {...props}
      type={type}
      disabled={disabled}
      whileHover={
        interactive ? { scale: hoverScale } : undefined
      }
      whileTap={
        interactive ? { scale: pressScale } : undefined
      }
      transition={
        interactive
          ? createTransition("fast")
          : { duration: 0 }
      }
    >
      {children}
    </motion.button>
  );
}

export type { MotionPressableProps };
