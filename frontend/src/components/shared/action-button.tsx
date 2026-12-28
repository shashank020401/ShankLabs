
import type { ReactNode } from "react";
import { LoaderCircle } from "lucide-react";

import {
  Button,
  type ButtonProps,
} from "@/components/ui/button";

import { cn } from "@/lib/utils";

interface ActionButtonProps
  extends Omit<
    ButtonProps,
    "asChild" | "aria-busy"
  > {
  loading?: boolean;
  loadingText?: string;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  fullWidth?: boolean;
}

export function ActionButton({
  children,
  loading = false,
  loadingText,
  leadingIcon,
  trailingIcon,
  fullWidth = false,
  disabled,
  className,
  ...props
}: ActionButtonProps) {
  return (
    <Button
      {...props}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      data-loading={loading ? "true" : "false"}
      className={cn(
        "relative",
        fullWidth && "w-full",
        loading && "disabled:opacity-80",
        className,
      )}
    >
      {/*
        Keep the original content in the layout
        to reduce button width changes.
      */}
      <span
        className={cn(
          "inline-flex items-center justify-center gap-2",
          loading && "invisible",
        )}
        aria-hidden={loading || undefined}
      >
        {leadingIcon && (
          <span
            className="inline-flex shrink-0"
            aria-hidden="true"
          >
            {leadingIcon}
          </span>
        )}

        {children}

        {trailingIcon && (
          <span
            className="inline-flex shrink-0"
            aria-hidden="true"
          >
            {trailingIcon}
          </span>
        )}
      </span>

      {loading && (
        <span
          className="absolute inset-0 inline-flex items-center justify-center gap-2 px-2"
        >
          <LoaderCircle
            className="size-4 shrink-0 motion-safe:animate-spin"
            aria-hidden="true"
          />

          <span className="truncate">
            {loadingText ?? "Loading..."}
          </span>
        </span>
      )}
    </Button>
  );
}

export type { ActionButtonProps };
