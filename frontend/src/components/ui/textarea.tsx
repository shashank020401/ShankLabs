
import * as React from "react";

import { cn } from "@/lib/utils";
import { formControlClassName } from "@/lib/form-styles";

function Textarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        formControlClassName,
        "min-h-28 resize-y px-3 py-3",
        "leading-relaxed",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
