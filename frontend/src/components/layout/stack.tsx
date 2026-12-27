
import type { ComponentPropsWithoutRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const stackVariants = cva(
  "flex min-w-0 flex-col",
  {
    variants: {
      gap: {
        none: "gap-0",
        sm: "gap-stack-sm",
        md: "gap-stack-md",
        lg: "gap-stack-lg",
        xl: "gap-stack-xl",
      },

      align: {
        start: "items-start",
        center: "items-center",
        end: "items-end",
        stretch: "items-stretch",
      },
    },

    defaultVariants: {
      gap: "md",
      align: "stretch",
    },
  },
);

interface StackProps
  extends ComponentPropsWithoutRef<"div">,
    VariantProps<typeof stackVariants> {}

export function Stack({
  gap,
  align,
  className,
  children,
  ...props
}: StackProps) {
  return (
    <div
      className={cn(
        stackVariants({ gap, align }),
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export type { StackProps };
