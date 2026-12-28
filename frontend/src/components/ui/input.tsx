
import * as React from "react";

import { cn } from "@/lib/utils";

import {
  formControlClassName,
  formControlHeightClassName,
} from "@/lib/form-styles";

function Input({
  className,
  type = "text",
  ...props
}: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        formControlClassName,
        formControlHeightClassName,
        "px-3 py-2",

        "file:mr-3 file:border-0",
        "file:bg-transparent",
        "file:text-sm file:font-semibold",
        "file:text-foreground",

        className,
      )}
      {...props}
    />
  );
}

export { Input };
