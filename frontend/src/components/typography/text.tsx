
import type { ComponentPropsWithoutRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const textVariants = cva(
  "font-sans break-words",
  {
    variants: {
      variant: {
        lead: "text-lead",
        "body-lg": "text-body-lg",
        body: "text-body",
        "body-sm": "text-body-sm",
        caption: "text-caption",
        overline: "text-overline uppercase",
      },

      tone: {
        default: "text-foreground",
        muted: "text-foreground-muted",
        subtle: "text-foreground-subtle",
        accent: "text-accent-text",
        success: "text-success",
        warning: "text-warning",
        error: "text-error",
        info: "text-info",
      },

      weight: {
        regular: "font-normal",
        medium: "font-medium",
        semibold: "font-semibold",
        bold: "font-bold",
        extrabold: "font-extrabold",
      },

      align: {
        left: "text-left",
        center: "text-center",
        right: "text-right",
      },

      measure: {
        narrow: "measure-narrow",
        body: "measure-body",
        wide: "measure-wide",
        full: "max-w-none",
      },
    },

    defaultVariants: {
      variant: "body",
      tone: "default",
      align: "left",
      measure: "full",
    },
  },
);

interface TextProps
  extends ComponentPropsWithoutRef<"p">,
    VariantProps<typeof textVariants> {
  as?: "p" | "span" | "div";
}

export function Text({
  as: Component = "p",
  variant,
  tone,
  weight,
  align,
  measure,
  className,
  children,
  ...props
}: TextProps) {
  return (
    <Component
      className={cn(
        textVariants({
          variant,
          tone,
          weight,
          align,
          measure,
        }),
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export { textVariants };
export type { TextProps };
