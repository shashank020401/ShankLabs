
import type { ComponentPropsWithoutRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const containerVariants = cva(
  "mx-auto w-full min-w-0",
  {
    variants: {
      size: {
        sm: "max-w-[var(--container-sm)]",
        md: "max-w-[var(--container-md)]",
        lg: "max-w-[var(--container-lg)]",
        xl: "max-w-[var(--container-xl)]",
        "2xl": "max-w-[var(--container-2xl)]",
        full: "max-w-none",
      },

      gutter: {
        true: "px-page-gutter",
        false: "px-0",
      },
    },

    defaultVariants: {
      size: "xl",
      gutter: true,
    },
  },
);

interface ContainerProps
  extends ComponentPropsWithoutRef<"div">,
    VariantProps<typeof containerVariants> {}

export function Container({
  size,
  gutter,
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        containerVariants({ size, gutter }),
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export type { ContainerProps };
