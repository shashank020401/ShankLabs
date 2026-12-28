
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center",
    "gap-2 whitespace-nowrap rounded-lg border",
    "border-transparent font-sans font-semibold",
    "select-none cursor-pointer",
    "interaction-transition interaction-press",

    "focus-visible:outline-2",
    "focus-visible:outline-offset-4",
    "focus-visible:outline-focus-ring",

    "disabled:pointer-events-none",
    "disabled:cursor-not-allowed disabled:opacity-50",

    "aria-disabled:pointer-events-none",
    "aria-disabled:opacity-50",

    "[&_svg]:pointer-events-none",
    "[&_svg]:shrink-0",
    "[&_svg:not([class*='size-'])]:size-4",
  ].join(" "),
  {
    variants: {
      variant: {
        default: [
          "bg-primary text-primary-foreground",
          "hover:bg-brand-secondary",
          "interaction-lift interaction-glow",
        ].join(" "),

        secondary: [
          "border-border-control",
          "bg-secondary text-secondary-foreground",
          "hover:bg-surface",
          "hover:border-foreground-muted",
          "interaction-lift",
        ].join(" "),

        outline: [
          "border-accent-text bg-transparent",
          "text-accent-text hover:bg-accent-soft",
          "interaction-lift",
        ].join(" "),

        ghost: [
          "bg-transparent text-foreground",
          "hover:bg-accent-soft hover:text-accent-text",
        ].join(" "),

        destructive: [
          "bg-error text-error-foreground",
          "hover:opacity-90",
        ].join(" "),

        link: [
          "bg-transparent text-accent-text",
          "underline-offset-4 hover:underline",
        ].join(" "),
      },

      size: {
        sm: "min-h-target px-3 text-xs",

        default: "min-h-target px-5 text-sm",

        lg: "min-h-[3.25rem] px-6 text-base",

        xl: "min-h-[3.75rem] px-8 text-base",

        icon: "size-target p-0",

        "icon-sm": "size-target p-0 [&_svg]:size-4",

        "icon-lg": "size-[3.25rem] p-0 [&_svg]:size-5",

        "icon-xs": "size-target p-0 [&_svg]:size-3.5",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ButtonProps =
  React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  type,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot.Root : "button";

  return (
    <Component
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(
        buttonVariants({ variant, size }),
        className,
      )}
      {...(!asChild
        ? { type: type ?? "button" }
        : {})}
      {...props}
    />
  );
}

export { Button, buttonVariants };
export type { ButtonProps };
