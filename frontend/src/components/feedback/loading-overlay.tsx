
"use client";

import type { ReactNode } from "react";

import { Spinner } from "./spinner";
import { cn } from "@/lib/utils";

export interface LoadingOverlayProps {
  loading: boolean;
  children: ReactNode;
  message?: string;
  className?: string;
}

export function LoadingOverlay({
  loading,
  children,
  message = "Processing...",
  className,
}: LoadingOverlayProps) {
  return (
    <div
      className={cn(
        "relative isolate min-w-0",
        className,
      )}
    >
      <div
        inert={loading}
        aria-busy={loading}
      >
        {children}
      </div>

      {loading && (
        <div
          role="status"
          className={cn(
            "absolute inset-0 z-raised",
            "flex flex-col items-center",
            "justify-center gap-3 p-4",
            "rounded-[inherit]",
            "bg-background/85 backdrop-blur-sm",
            "text-center",
          )}
        >
          <Spinner size="lg" decorative />

          <span className="text-body-sm font-semibold">
            {message}
          </span>
        </div>
      )}
    </div>
  );
}