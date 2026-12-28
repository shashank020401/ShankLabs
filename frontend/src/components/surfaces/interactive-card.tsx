
import { cn } from "@/lib/utils";

import {
  Surface,
  type SurfaceProps,
} from "./surface";

export interface InteractiveCardProps
  extends SurfaceProps {
  lift?: boolean;
  highlight?: boolean;
}

export function InteractiveCard({
  lift = true,
  highlight = true,
  className,
  ...props
}: InteractiveCardProps) {
  return (
    <Surface
      {...props}
      className={cn(
        "group/interactive",

        lift &&
          "motion-safe:hover:-translate-y-1",

        highlight &&
          "hover:border-accent-text/50",

        "hover:shadow-shank-lg",
        "focus-within:border-focus-ring",

        className,
      )}
    />
  );
}
