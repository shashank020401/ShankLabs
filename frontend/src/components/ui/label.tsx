
import * as React from "react";
import { cn } from "@/lib/utils";

function Label({
  className,
  ...props
}: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        "inline-flex items-center gap-1.5",
        "font-sans text-sm font-semibold",
        "leading-normal text-foreground",
        "peer-disabled:cursor-not-allowed",
        "peer-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Label };
