
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  [
    "inline-flex w-fit shrink-0",
    "items-center justify-center gap-1.5",
    "whitespace-nowrap rounded-full border",
    "border-transparent font-sans font-semibold",
    "leading-none",

    "[&_svg]:pointer-events-none",
    "[&_svg]:shrink-0",
    "[&_svg:not([class*='size-'])]:size-3",
  ].join(" "),
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground",

        secondary:
          "bg-secondary text-secondary-foreground",

        outline:
          "border-border-control bg-transparent text-foreground",

        destructive:
          "bg-error text-error-foreground",

        brand:
          "border-accent-text bg-accent-soft text-accent-text",

        success:
          "bg-success-soft text-success",

        warning:
          "bg-warning-soft text-warning",

        error:
          "bg-error-soft text-error",

        info:
          "bg-info-soft text-info",

        neutral:
          "bg-surface-elevated text-foreground-muted",
      },

      size: {
        sm: "min-h-5 px-2 py-1 text-[0.625rem]",

        default: "min-h-6 px-2.5 py-1 text-xs",

        lg: "min-h-7 px-3 py-1.5 text-sm",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type BadgeProps =
  React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    asChild?: boolean;
  };

function Badge({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: BadgeProps) {
  const Component = asChild ? Slot.Root : "span";

  return (
    <Component
      data-slot="badge"
      data-variant={variant}
      data-size={size}
      className={cn(
        badgeVariants({ variant, size }),
        className,
      )}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
export type { BadgeProps };
