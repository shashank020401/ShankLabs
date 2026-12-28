
import type {
  Transition,
  Variants,
} from "motion/react";

export const motionTokens = {
  duration: {
    fast: 0.15,
    normal: 0.25,
    slow: 0.4,
    enter: 0.6,
  },

  ease: {
    premium: [0.16, 1, 0.3, 1] as const,
    linear: [0, 0, 1, 1] as const,
  },

  distance: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 40,
  },

  scale: {
    enter: 0.96,
    hover: 1.03,
    press: 0.97,
  },

  stagger: {
    fast: 0.05,
    normal: 0.08,
    slow: 0.12,
  },

  viewport: {
    once: true,
    amount: 0.15,
  },
} as const;

export type MotionDuration =
  keyof typeof motionTokens.duration;

export type MotionDirection =
  | "up"
  | "down"
  | "left"
  | "right"
  | "none";

export function createTransition(
  duration: MotionDuration = "normal",
  delay = 0,
): Transition {
  return {
    duration: motionTokens.duration[duration],
    ease: motionTokens.ease.premium,
    delay,
  };
}

export function createFadeVariants(
  direction: MotionDirection = "up",
  distance: number = motionTokens.distance.md,
): Variants {
  const offset = {
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  }[direction];

  return {
    hidden: {
      opacity: 0,
      ...offset,
    },

    visible: {
      opacity: 1,
      x: 0,
      y: 0,
    },
  };
}

export const scaleVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: motionTokens.scale.enter,
  },

  visible: {
    opacity: 1,
    scale: 1,
  },
};
