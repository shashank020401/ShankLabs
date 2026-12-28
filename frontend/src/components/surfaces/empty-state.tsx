
import type { ReactNode } from "react";
import { FolderOpen } from "lucide-react";

import { Heading, Text } from "@/components/typography";
import { cn } from "@/lib/utils";

import {
  Surface,
  type SurfaceProps,
} from "./surface";

export interface EmptyStateProps
  extends Omit<SurfaceProps, "title"> {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  headingAs?: "h2" | "h3" | "h4";
}

export function EmptyState({
  icon = <FolderOpen />,
  title,
  description,
  action,
  headingAs = "h3",
  className,
  ...props
}: EmptyStateProps) {
  return (
    <Surface
      variant="outline"
      padding="spacious"
      {...props}
      className={cn(
        "flex min-h-64 flex-col",
        "items-center justify-center gap-4",
        "border-dashed text-center",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "flex size-16 items-center justify-center",
          "rounded-2xl bg-accent-soft",
          "text-accent-text",
          "[&_svg]:size-8",
        )}
      >
        {icon}
      </div>

      <Heading
        as={headingAs}
        variant="h4"
        align="center"
      >
        {title}
      </Heading>

      {description && (
        <Text
          variant="body-sm"
          tone="muted"
          align="center"
          measure="narrow"
        >
          {description}
        </Text>
      )}

      {action && (
        <div className="pt-2">
          {action}
        </div>
      )}
    </Surface>
  );
}
