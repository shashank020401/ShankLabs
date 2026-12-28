
import { cn } from "@/lib/utils";

export const formControlClassName = cn(
  "w-full min-w-0 rounded-lg border",
  "border-border-control bg-surface",
  "font-sans text-base text-foreground",
  "shadow-none interaction-transition",

  "placeholder:text-foreground-subtle",

  "hover:border-foreground-muted",

  "focus-visible:border-focus-ring",
  "focus-visible:outline-2",
  "focus-visible:outline-focus-ring",
  "focus-visible:outline-offset-2",

  "disabled:cursor-not-allowed",
  "disabled:opacity-50",

  "aria-invalid:border-error",
  "aria-invalid:focus-visible:outline-error",

  "selection:bg-brand-primary",
  "selection:text-brand-black",
);

export const formControlHeightClassName =
  "min-h-target";

export const formChoiceClassName = cn(
  "shrink-0 cursor-pointer",
  "border border-border-control",
  "bg-surface interaction-transition",

  "focus-visible:outline-2",
  "focus-visible:outline-offset-4",
  "focus-visible:outline-focus-ring",

  "disabled:cursor-not-allowed",
  "disabled:opacity-50",

  "aria-invalid:border-error",
);
