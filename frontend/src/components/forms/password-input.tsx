
"use client";

import { useState, type ComponentProps } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";

import { InputWithIcon } from "./input-with-icon";
import { cn } from "@/lib/utils";

interface PasswordInputProps
  extends Omit<ComponentProps<"input">, "type"> {
  showLeadingIcon?: boolean;
}

export function PasswordInput({
  showLeadingIcon = true,
  disabled,
  className,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative min-w-0">
      <InputWithIcon
        {...props}
        type={visible ? "text" : "password"}
        disabled={disabled}
        leadingIcon={
          showLeadingIcon ? <LockKeyhole /> : undefined
        }
        className={cn("pe-12", className)}
      />

      <button
        type="button"
        disabled={disabled}
        aria-label={
          visible ? "Hide password" : "Show password"
        }
        className={cn(
          "absolute inset-y-0 end-0",
          "inline-flex w-11 items-center justify-center",
          "rounded-lg text-foreground-muted",
          "hover:text-accent-text",
          "interaction-transition",
          "focus-visible:outline-2",
          "focus-visible:outline-focus-ring",
          "focus-visible:outline-offset-2",
          "disabled:cursor-not-allowed",
          "disabled:opacity-50",
        )}
        onClick={() => setVisible((value) => !value)}
      >
        {visible ? (
          <EyeOff className="size-4" aria-hidden="true" />
        ) : (
          <Eye className="size-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

export type { PasswordInputProps };
