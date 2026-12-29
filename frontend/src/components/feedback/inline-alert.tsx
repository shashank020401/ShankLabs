
"use client";

import type { ReactNode } from "react";

import {
  CheckCircle2,
  CircleAlert,
  Info,
  TriangleAlert,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";

export interface InlineAlertProps {
  tone?: "success" | "warning" | "error" | "info";
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  onDismiss?: () => void;
  announce?: boolean;
  className?: string;
}

const variants = {
  success: {
    icon: CheckCircle2,
    classes:
      "border-success/25 bg-success-soft text-success",
  },

  warning: {
    icon: TriangleAlert,
    classes:
      "border-warning/25 bg-warning-soft text-warning",
  },

  error: {
    icon: CircleAlert,
    classes:
      "border-error/25 bg-error-soft text-error",
  },

  info: {
    icon: Info,
    classes:
      "border-info/25 bg-info-soft text-info",
  },
};

export function InlineAlert({
  tone = "info",
  title,
  description,
  action,
  onDismiss,
  announce = false,
  className,
}: InlineAlertProps) {
  const variant = variants[tone];
  const Icon = variant.icon;

  return (
    <div
      className={cn(
        "flex items-start gap-3",
        "rounded-xl border p-4",
        variant.classes,
        className,
      )}
    >
      <Icon
        aria-hidden="true"
        className="mt-0.5 size-5 shrink-0"
      />

      <div className="min-w-0 flex-1 space-y-2">
        <div
          role={
            announce
              ? tone === "error"
                ? "alert"
                : "status"
              : undefined
          }
        >
          <p className="font-semibold">
            {title}
          </p>

          {description && (
            <div className="mt-1 text-body-sm">
              {description}
            </div>
          )}
        </div>

        {action && (
          <div className="pt-1">
            {action}
          </div>
        )}
      </div>

      {onDismiss && (
        <button
          type="button"
          aria-label="Dismiss notification"
          onClick={onDismiss}
          className={cn(
            "-mr-2 -mt-2 inline-flex size-11",
            "shrink-0 items-center justify-center",
            "rounded-lg hover:bg-black/5",
            "dark:hover:bg-white/5",
            "transition-colors duration-fast",
          )}
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      )}
    </div>
  );
}