
import type { ComponentPropsWithoutRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const sectionVariants = cva(
  "relative min-w-0",
  {
    variants: {
      spacing: {
        none: "py-0",
        compact: "py-section-compact",
        standard: "py-section-standard",
        spacious: "py-section-spacious",
      },

      surface: {
        transparent: "bg-transparent",
        background: "bg-background",
        surface: "bg-surface",
        elevated: "bg-surface-elevated",
      },
    },

    defaultVariants: {
      spacing: "standard",
      surface: "transparent",
    },
  },
);

interface SectionProps
  extends ComponentPropsWithoutRef<"section">,
    VariantProps<typeof sectionVariants> {}

export function Section({
  spacing,
  surface,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        sectionVariants({ spacing, surface }),
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}

export type { SectionProps };
