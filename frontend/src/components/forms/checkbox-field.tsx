
"use client";

import { useId, type ComponentProps } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface CheckboxFieldProps
  extends ComponentProps<typeof Checkbox> {
  label: string;
  description?: string;
  wrapperClassName?: string;
}

export function CheckboxField({
  id,
  label,
  description,
  disabled,
  wrapperClassName,
  "aria-describedby": externalDescription,
  ...props
}: CheckboxFieldProps) {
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
        "flex min-h-target items-center gap-3",
        disabled && "opacity-60",
        wrapperClassName,
      )}
    >
      <Checkbox
        {...props}
        id={fieldId}
        disabled={disabled}
        aria-describedby={describedBy}
      />

      <div className="min-w-0 flex-1">
        <Label
          htmlFor={fieldId}
          className={cn(
            "flex min-h-target cursor-pointer",
            "items-center py-2",
            disabled && "cursor-not-allowed",
          )}
        >
          {label}
        </Label>

        {description && (
          <p
            id={descriptionId}
            className="text-xs text-foreground-muted"
          >
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

export type { CheckboxFieldProps };
