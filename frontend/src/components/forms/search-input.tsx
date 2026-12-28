
"use client";

import type { ComponentProps } from "react";
import { Search, X } from "lucide-react";

import { InputWithIcon } from "./input-with-icon";
import { cn } from "@/lib/utils";

interface SearchInputProps
  extends Omit<
    ComponentProps<"input">,
    "type" | "value" | "defaultValue" | "onChange"
  > {
  value: string;
  onValueChange: (value: string) => void;
  clearable?: boolean;
}

export function SearchInput({
  value,
  onValueChange,
  clearable = true,
  disabled,
  readOnly,
  className,
  placeholder = "Search...",
  ...props
}: SearchInputProps) {
  const showClear =
    clearable &&
    value.length > 0 &&
    !disabled &&
    !readOnly;

  return (
    <div className="relative min-w-0">
      <InputWithIcon
        {...props}
        type="search"
        value={value}
        disabled={disabled}
        readOnly={readOnly}
        placeholder={placeholder}
        leadingIcon={<Search />}
        onChange={(event) =>
          onValueChange(event.target.value)
        }
        className={cn(
          "[&::-webkit-search-cancel-button]:appearance-none",
          clearable && "pe-12",
          className,
        )}
      />

      {showClear && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onValueChange("")}
          className={cn(
            "absolute inset-y-0 end-0",
            "inline-flex w-11 items-center justify-center",
            "rounded-lg text-foreground-muted",
            "hover:text-accent-text",
            "interaction-transition",
            "focus-visible:outline-2",
            "focus-visible:outline-focus-ring",
            "focus-visible:outline-offset-2",
          )}
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export type { SearchInputProps };
