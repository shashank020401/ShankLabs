
import type { ComponentProps } from "react";

import { cva, type VariantProps } from
  "class-variance-authority";

import { LoaderCircle } from "lucide-react";

import { cn } from "@/lib/utils";

const spinnerVariants = cva(
  "inline-block shrink-0 animate-shank-spin",
  {
    variants: {
      size: {
        sm: "size-[var(--spinner-size-sm)]",
        md: "size-[var(--spinner-size-md)]",
        lg: "size-[var(--spinner-size-lg)]",
        xl: "size-[var(--spinner-size-xl)]",
      },

      tone: {
        default: "text-accent-text",
        muted: "text-foreground-muted",
        inherit: "text-current",
      },
    },

    defaultVariants: {
      size: "md",
      tone: "default",
    },
  },
);

export interface SpinnerProps
  extends ComponentProps<"span">,
    VariantProps<typeof spinnerVariants> {
  label?: string;
  decorative?: boolean;
}

export function Spinner({
  size,
  tone,
  label = "Loading",
  decorative = false,
  className,
  ...props
}: SpinnerProps) {
  return (
    <span
      {...props}
      role={decorative ? undefined : "status"}
      aria-hidden={decorative || undefined}
      className={cn(
        "inline-flex items-center justify-center",
        className,
      )}
    >
      <LoaderCircle
        aria-hidden="true"
        className={spinnerVariants({
          size,
          tone,
        })}
      />

      {!decorative && (
        <span className="sr-only">
          {label}
        </span>
      )}
    </span>
  );
}