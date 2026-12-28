
import type { ReactNode } from "react";

import { Heading, Text } from "@/components/typography";
import { cn } from "@/lib/utils";

import {
  InteractiveCard,
  type InteractiveCardProps,
} from "./interactive-card";

export interface FeatureCardProps
  extends Omit<InteractiveCardProps, "title"> {
  icon?: ReactNode;
  title: string;
  description: string;
  eyebrow?: string;
  action?: ReactNode;
  headingAs?: "h2" | "h3" | "h4";
}

export function FeatureCard({
  icon,
  title,
  description,
  eyebrow,
  action,
  headingAs = "h3",
  children,
  className,
  ...props
}: FeatureCardProps) {
  return (
    <InteractiveCard
      {...props}
      className={cn(
        "flex h-full flex-col gap-5",
        className,
      )}
    >
      {icon && (
        <div
          aria-hidden="true"
          className={cn(
            "flex size-12 items-center justify-center",
            "rounded-xl border border-accent-text/20",
            "bg-accent-soft text-accent-text",
            "[&_svg]:size-6",
            "surface-transition",
            "motion-safe:group-hover/interactive:scale-105",
          )}
        >
          {icon}
        </div>
      )}

      <div className="flex flex-col gap-2">
        {eyebrow && (
          <Text
            variant="overline"
            tone="accent"
          >
            {eyebrow}
          </Text>
        )}

        <Heading
          as={headingAs}
          variant="h4"
        >
          {title}
        </Heading>

        <Text
          variant="body-sm"
          tone="muted"
        >
          {description}
        </Text>
      </div>

      {children}

      {action && (
        <div className="mt-auto pt-2">
          {action}
        </div>
      )}
    </InteractiveCard>
  );
}
