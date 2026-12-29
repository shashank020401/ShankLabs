
"use client";

import type { ReactNode } from "react";

import {
  CircleAlert,
  RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Heading, Text } from "@/components/typography";
import { cn } from "@/lib/utils";

export interface ErrorStateProps {
  title?: string;
  description?: string;
  icon?: ReactNode;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
}

export function ErrorState({
  title = "Something went wrong.",
  description =
    "We couldn't load this content. Please try again.",
  icon,
  onRetry,
  retryLabel = "Try again",
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "flex min-h-64 flex-col",
        "items-center justify-center",
        "gap-4 rounded-xl border border-border",
        "bg-surface p-6 text-center",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="flex size-16 items-center justify-center rounded-2xl bg-error-soft text-error"
      >
        {icon ?? <CircleAlert className="size-8" />}
      </div>

      <Heading as="h3" variant="h4">
        {title}
      </Heading>

      <Text
        tone="muted"
        align="center"
        measure="narrow"
      >
        {description}
      </Text>

      {onRetry && (
        <Button
          type="button"
          variant="outline"
          onClick={onRetry}
        >
          <RefreshCw aria-hidden="true" className="size-4" />
          {retryLabel}
        </Button>
      )}
    </div>
  );
}