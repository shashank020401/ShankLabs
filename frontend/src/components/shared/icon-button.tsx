
import type { ReactNode } from "react";

import {
  Button,
  type ButtonProps,
} from "@/components/ui/button";

interface IconButtonProps
  extends Omit<
    ButtonProps,
    | "children"
    | "size"
    | "asChild"
    | "aria-label"
    | "aria-labelledby"
  > {
  icon: ReactNode;
  label: string;
  size?: "sm" | "default" | "lg";
}

const iconSizes = {
  sm: "icon-sm",
  default: "icon",
  lg: "icon-lg",
} as const;

export function IconButton({
  icon,
  label,
  size = "default",
  variant = "ghost",
  title,
  ...props
}: IconButtonProps) {
  return (
    <Button
      {...props}
      variant={variant}
      size={iconSizes[size]}
      aria-label={label}
      title={title ?? label}
    >
      <span
        className="inline-flex items-center justify-center"
        aria-hidden="true"
      >
        {icon}
      </span>
    </Button>
  );
}

export type { IconButtonProps };
