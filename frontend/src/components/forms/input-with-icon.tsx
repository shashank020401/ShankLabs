
import type {
  ComponentProps,
  ReactNode,
} from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface InputWithIconProps
  extends ComponentProps<"input"> {
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  wrapperClassName?: string;
}

export function InputWithIcon({
  leadingIcon,
  trailingIcon,
  wrapperClassName,
  className,
  ...props
}: InputWithIconProps) {
  return (
    <div className={cn("relative min-w-0", wrapperClassName)}>
      {leadingIcon && (
        <span
          className={cn(
            "pointer-events-none absolute inset-y-0",
            "start-3 flex items-center",
            "text-foreground-muted",
            "[&_svg]:size-4",
          )}
          aria-hidden="true"
        >
          {leadingIcon}
        </span>
      )}

      <Input
        {...props}
        className={cn(
          leadingIcon && "ps-10",
          trailingIcon && "pe-10",
          className,
        )}
      />

      {trailingIcon && (
        <span
          className={cn(
            "pointer-events-none absolute inset-y-0",
            "end-3 flex items-center",
            "text-foreground-muted",
            "[&_svg]:size-4",
          )}
          aria-hidden="true"
        >
          {trailingIcon}
        </span>
      )}
    </div>
  );
}

export type { InputWithIconProps };
