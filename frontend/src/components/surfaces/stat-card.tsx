
import type { ReactNode } from "react";

import {
  ArrowDownRight,
  ArrowUpRight,
  Minus,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Text } from "@/components/typography";

import {
  Surface,
  type SurfaceProps,
} from "./surface";

type TrendDirection = "up" | "down" | "neutral";

type TrendSentiment =
  | "positive"
  | "negative"
  | "neutral";

export interface StatCardProps
  extends Omit<SurfaceProps, "title"> {
  label: string;
  value: string | number;
  icon?: ReactNode;
  description?: string;

  trend?: {
    value: string;
    direction: TrendDirection;
    sentiment?: TrendSentiment;
    label?: string;
  };
}

export function StatCard({
  label,
  value,
  icon,
  description,
  trend,
  children,
  className,
  ...props
}: StatCardProps) {
  const TrendIcon =
    trend?.direction === "up"
      ? ArrowUpRight
      : trend?.direction === "down"
        ? ArrowDownRight
        : Minus;

  const sentiment =
    trend?.sentiment ?? "neutral";

  return (
    <Surface
      {...props}
      className={cn(
        "flex h-full flex-col gap-4",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <Text
          variant="body-sm"
          tone="muted"
          weight="semibold"
        >
          {label}
        </Text>

        {icon && (
          <div
            aria-hidden="true"
            className={cn(
              "flex size-10 shrink-0",
              "items-center justify-center",
              "rounded-lg bg-accent-soft",
              "text-accent-text",
              "[&_svg]:size-5",
            )}
          >
            {icon}
          </div>
        )}
      </div>

      <p
        className={cn(
          "break-words font-sans",
          "text-h2 font-extrabold",
          "tracking-tight tabular-nums",
          "text-foreground",
        )}
      >
        {value}
      </p>

      {trend && (
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1",
              "text-sm font-semibold",

              sentiment === "positive" &&
                "text-success",

              sentiment === "negative" &&
                "text-error",

              sentiment === "neutral" &&
                "text-foreground-muted",
            )}
          >
            <TrendIcon
              className="size-4"
              aria-hidden="true"
            />

            <span className="sr-only">
              {trend.direction === "up"
                ? "Increase: "
                : trend.direction === "down"
                  ? "Decrease: "
                  : "No change: "}
            </span>

            {trend.value}
          </span>

          {trend.label && (
            <Text
              as="span"
              variant="caption"
              tone="muted"
            >
              {trend.label}
            </Text>
          )}
        </div>
      )}

      {description && (
        <Text
          variant="body-sm"
          tone="muted"
        >
          {description}
        </Text>
      )}

      {children}
    </Surface>
  );
}
