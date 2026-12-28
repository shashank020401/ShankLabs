
"use client";

import * as React from "react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";
import { Check, Minus } from "lucide-react";

import { cn } from "@/lib/utils";
import { formChoiceClassName } from "@/lib/form-styles";

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        formChoiceClassName,
        "peer size-5 rounded-sm",

        "data-[state=checked]:border-brand-primary",
        "data-[state=checked]:bg-brand-primary",
        "data-[state=checked]:text-brand-black",

        "data-[state=indeterminate]:border-brand-primary",
        "data-[state=indeterminate]:bg-brand-primary",
        "data-[state=indeterminate]:text-brand-black",

        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="group flex items-center justify-center"
      >
        <Check
          className="size-3.5 group-data-[state=indeterminate]:hidden"
          aria-hidden="true"
        />

        <Minus
          className="hidden size-3.5 group-data-[state=indeterminate]:block"
          aria-hidden="true"
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
