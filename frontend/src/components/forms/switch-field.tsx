
"use client";

import { useId, type ComponentProps } from "react";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface SwitchFieldProps
  extends ComponentProps<typeof Switch> {
  label: string;
  description?: string;
  wrapperClassName?: string;
}

export function SwitchField({
  id,
  label,
  description,
  disabled,
  wrapperClassName,
  "aria-describedby": externalDescription,
  ...props
}: SwitchFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const descriptionId = `${fieldId}-description`;

  const describedBy = [
    externalDescription,
    description ? descriptionId : undefined,
  ].filter(Boolean).join(" ") || undefined;

  return (
    <div
      className={cn(
        "flex min-h-target items-center gap-4",
        "rounded-lg border border-border",
        "bg-surface p-3",
        disabled && "opacity-60",
        wrapperClassName,
      )}
    >
      <div className="min-w-0 flex-1">
        <Label
          htmlFor={fieldId}
          className={cn(
            "flex min-h-target cursor-pointer items-center",
            disabled && "cursor-not-allowed",
          )}
        >
          {label}
        </Label>

        {description && (
          <p
            id={descriptionId}
            className="text-xs leading-relaxed text-foreground-muted"
          >
            {description}
          </p>
        )}
      </div>

      <Switch
        {...props}
        id={fieldId}
        disabled={disabled}
        aria-describedby={describedBy}
      />
    </div>
  );
}

export type { SwitchFieldProps };
