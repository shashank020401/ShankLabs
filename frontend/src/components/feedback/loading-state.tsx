
import type { ComponentProps } from "react";

import { Spinner } from "./spinner";
import { BrandLoader } from "./brand-loader";

import { cn } from "@/lib/utils";

export interface LoadingStateProps
  extends ComponentProps<"div"> {
  message?: string;
  variant?: "spinner" | "brand";
}

export function LoadingState({
  message = "Loading content...",
  variant = "spinner",
  className,
  ...props
}: LoadingStateProps) {
  return (
    <div
      {...props}
      className={cn(
        "flex min-h-48 flex-col",
        "items-center justify-center",
        "gap-4 p-6 text-center",
        className,
      )}
    >
      {variant === "brand" ? (
        <BrandLoader message={message} />
      ) : (
        <div
          role="status"
          className="flex flex-col items-center gap-3"
        >
          <Spinner size="lg" decorative />

          <p className="text-body-sm text-foreground-muted">
            {message}
          </p>
        </div>
      )}
    </div>
  );
}