
"use client";

import * as React from "react";
import { Switch as SwitchPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";
import { formChoiceClassName } from "@/lib/form-styles";

function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        formChoiceClassName,
        "peer inline-flex h-6 w-11 items-center",
        "rounded-full p-0.5",
        "data-[state=unchecked]:bg-surface-elevated",
        "data-[state=checked]:border-brand-primary",
        "data-[state=checked]:bg-brand-primary",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block size-[18px]",
          "rounded-full bg-foreground-muted",
          "transition-transform duration-fast",
          "ease-shank motion-reduce:transition-none",
          "data-[state=unchecked]:translate-x-0",
          "data-[state=checked]:translate-x-5",
          "data-[state=checked]:bg-brand-black",
          "rtl:data-[state=checked]:-translate-x-5",
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
