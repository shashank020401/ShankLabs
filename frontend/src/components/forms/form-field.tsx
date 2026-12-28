
"use client";

import { useId, type ReactNode } from "react";
import { CircleAlert } from "lucide-react";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface FieldControlProps {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
  "aria-required"?: boolean;
}

interface FormFieldProps {
  id?: string;
  label: string;
  description?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: (props: FieldControlProps) => ReactNode;
}

export function FormField({
  id,
  label,
  description,
  error,
  required = false,
  className,
  children,
}: FormFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  const descriptionId = `${fieldId}-description`;
  const errorId = `${fieldId}-error`;

  const describedBy = [
    description ? descriptionId : undefined,
    error ? errorId : undefined,
  ]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <div className={cn("grid min-w-0 gap-2", className)}>
      <Label htmlFor={fieldId}>
        {label}

        {required && (
          <span
            className="text-error"
            aria-hidden="true"
          >
            *
          </span>
        )}
      </Label>

      {children({
        id: fieldId,
        "aria-describedby": describedBy,
        "aria-invalid": Boolean(error) || undefined,
        "aria-required": required || undefined,
      })}

      {description && (
        <p
          id={descriptionId}
          className="text-xs leading-relaxed text-foreground-muted"
        >
          {description}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          className="flex items-start gap-1.5 text-xs leading-relaxed text-error"
        >
          <CircleAlert
            className="mt-0.5 size-3.5 shrink-0"
            aria-hidden="true"
          />

          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

export type {
  FormFieldProps,
  FieldControlProps,
};
