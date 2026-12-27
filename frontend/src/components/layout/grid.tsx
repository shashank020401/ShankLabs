
import type { ComponentPropsWithoutRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const gridVariants = cva(
  "grid min-w-0",
  {
    variants: {
      columns: {
        one: "grid-cols-1",
        two: "grid-cols-1 sm:grid-cols-2",
        three: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        four: "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4",
      },

      gap: {
        sm: "gap-3",
        md: "gap-layout-grid",
        lg: "gap-8",
      },
    },

    defaultVariants: {
      columns: "three",
      gap: "md",
    },
  },
);

interface GridProps
  extends ComponentPropsWithoutRef<"div">,
    VariantProps<typeof gridVariants> {}

export function Grid({
  columns,
  gap,
  className,
  children,
  ...props
}: GridProps) {
  return (
    <div
      className={cn(
        gridVariants({ columns, gap }),
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export type { GridProps };
