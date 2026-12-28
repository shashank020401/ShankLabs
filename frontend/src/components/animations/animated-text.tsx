
"use client";

import { motion, type Variants } from "motion/react";

import {
  createFadeVariants,
  createTransition,
  motionTokens,
  type MotionDuration,
} from "@/config/motion";

import { useMotionPreference } from "@/hooks/use-motion-preference";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  mode?: "whole" | "words";
  trigger?: "mount" | "viewport";
  duration?: MotionDuration;
  stagger?: number;
  className?: string;
}

export function AnimatedText({
  text,
  mode = "words",
  trigger = "mount",
  duration = "enter",
  stagger = motionTokens.stagger.normal,
  className,
}: AnimatedTextProps) {
  const { motionEnabled } = useMotionPreference();

  if (!motionEnabled) {
    return <span className={className}>{text}</span>;
  }

  const segments =
    mode === "whole"
      ? [text]
      : text.split(/(\s+)/);

  const containerVariants: Variants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: stagger,
      },
    },
  };

  return (
    <motion.span
      className={cn("relative", className)}
      variants={containerVariants}
      initial="hidden"
      animate={
        trigger === "mount" ? "visible" : undefined
      }
      whileInView={
        trigger === "viewport" ? "visible" : undefined
      }
      viewport={motionTokens.viewport}
    >
      <span className="sr-only">{text}</span>

      <span aria-hidden="true">
        {segments.map((segment, index) =>
          /^\s+$/.test(segment) ? (
            <span key={index}>{segment}</span>
          ) : (
            <motion.span
              key={index}
              className={
                mode === "words"
                  ? "inline-block max-w-full"
                  : "inline-block"
              }
              variants={createFadeVariants("up", 12)}
              transition={createTransition(duration)}
            >
              {segment}
            </motion.span>
          ),
        )}
      </span>
    </motion.span>
  );
}

export type { AnimatedTextProps };
