
"use client";

import {
  motion,
  type HTMLMotionProps,
  type Variants,
} from "motion/react";

import { motionTokens } from "@/config/motion";
import { useMotionPreference } from "@/hooks/use-motion-preference";

interface StaggerContainerProps
  extends Omit<
    HTMLMotionProps<"div">,
    | "initial"
    | "animate"
    | "whileInView"
    | "variants"
    | "viewport"
  > {
  stagger?: number;
  delayChildren?: number;
  trigger?: "mount" | "viewport";
  once?: boolean;
  amount?: number | "some" | "all";
}

export function StaggerContainer({
  children,
  stagger = motionTokens.stagger.normal,
  delayChildren = 0,
  trigger = "viewport",
  once = true,
  amount = motionTokens.viewport.amount,
  ...props
}: StaggerContainerProps) {
  const { motionEnabled } = useMotionPreference();

  const variants: Variants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: motionEnabled ? stagger : 0,
        delayChildren: motionEnabled ? delayChildren : 0,
      },
    },
  };

  return (
    <motion.div
      {...props}
      variants={variants}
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
      viewport={{ once, amount }}
    >
      {children}
    </motion.div>
  );
}

export type { StaggerContainerProps };
