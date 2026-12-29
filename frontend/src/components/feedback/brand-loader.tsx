
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export interface BrandLoaderProps
  extends ComponentProps<"div"> {
  size?: "sm" | "md" | "lg";
  message?: string;
  showBrand?: boolean;
}

const sizes = {
  sm: "size-12 text-xl",
  md: "size-20 text-3xl",
  lg: "size-28 text-5xl",
};

export function BrandLoader({
  size = "md",
  message = "Preparing your experience...",
  showBrand = true,
  className,
  ...props
}: BrandLoaderProps) {
  return (
    <div
      {...props}
      role="status"
      className={cn(
        "flex flex-col items-center",
        "justify-center gap-4 text-center",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "relative flex items-center justify-center",
          sizes[size],
        )}
      >
        <div
          className="absolute inset-0 rounded-full border-[3px] border-border"
        />

        <div
          className={cn(
            "absolute inset-0 rounded-full",
            "border-[3px] border-transparent",
            "border-t-accent-text",
            "animate-shank-spin",
          )}
        />

        <span className="font-heading font-extrabold text-accent-text">
          S.
        </span>
      </div>

      {showBrand && (
        <span
          aria-hidden="true"
          className="font-heading text-h4 font-bold"
        >
          ShankLabs
          <span className="text-accent-text">
            .
          </span>
        </span>
      )}

      <span className="text-body-sm text-foreground-muted">
        {message}
      </span>
    </div>
  );
}