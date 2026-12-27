
import type { ComponentPropsWithoutRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const headingVariants = cva(
  "font-heading break-words",
  {
    variants: {
      variant: {
        "display-xl": "text-display-xl",
        display: "text-display",
        h1: "text-h1",
        h2: "text-h2",
        h3: "text-h3",
        h4: "text-h4",
        h5: "text-h5",
        h6: "text-h6",
      },

      tone: {
        default: "text-foreground",
        muted: "text-foreground-muted",
        accent: "text-accent-text",
      },

      align: {
        left: "text-left",
        center: "text-center",
        right: "text-right",
      },

      balance: {
        true: "text-balance",
        false: "",
      },
    },

    defaultVariants: {
      tone: "default",
      align: "left",
      balance: true,
    },
  },
);

type HeadingElement =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6";

interface HeadingProps
  extends ComponentPropsWithoutRef<"h2">,
    VariantProps<typeof headingVariants> {
  as?: HeadingElement;
}

export function Heading({
  as: Component = "h2",
  variant,
  tone,
  align,
  balance,
  className,
  children,
  ...props
}: HeadingProps) {
  return (
    <Component
      className={cn(
        headingVariants({
          variant: variant ?? Component,
          tone,
          align,
          balance,
        }),
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export { headingVariants };
export type { HeadingProps };
