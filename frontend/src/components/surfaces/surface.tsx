
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

export const surfaceVariants = cva(
  [
    "relative min-w-0",
    "rounded-surface border",
    "surface-transition",
  ],
  {
    variants: {
      variant: {
        default:
          "border-border bg-surface text-foreground",

        elevated:
          "border-border bg-surface-elevated text-foreground shadow-shank-md",

        outline:
          "border-border-strong bg-transparent text-foreground",

        subtle:
          "border-transparent bg-surface-elevated text-foreground",

        glass:
          "border-border bg-surface/90 text-foreground backdrop-blur-md",

        brand:
          "border-transparent bg-gradient-brand text-brand-black",

        accent:
          "border-accent-text/30 bg-accent-soft text-foreground",

        ghost:
          "border-transparent bg-transparent text-foreground",
      },

      padding: {
        none: "p-0",
        compact: "p-surface-compact",
        standard: "p-surface-standard",
        spacious: "p-surface-spacious",
      },

      radius: {
        default: "rounded-surface",
        large: "rounded-surface-large",
        small: "rounded-lg",
      },
    },

    defaultVariants: {
      variant: "default",
      padding: "standard",
      radius: "default",
    },
  },
);

export interface SurfaceProps
  extends ComponentProps<"div">,
    VariantProps<typeof surfaceVariants> {}

export function Surface({
  variant,
  padding,
  radius,
  className,
  ...props
}: SurfaceProps) {
  return (
    <div
      data-slot="surface"
      className={cn(
        surfaceVariants({
          variant,
          padding,
          radius,
        }),
        className,
      )}
      {...props}
    />
  );
}
