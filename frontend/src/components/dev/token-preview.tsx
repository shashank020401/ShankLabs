
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
} from "lucide-react";

import { cn } from "@/lib/utils";

const statuses = [
  {
    title: "Success",
    description: "Changes saved successfully.",
    icon: CheckCircle2,
    className: "bg-success-soft text-success",
  },
  {
    title: "Warning",
    description: "Your session is about to expire.",
    icon: AlertTriangle,
    className: "bg-warning-soft text-warning",
  },
  {
    title: "Error",
    description: "Unable to complete the request.",
    icon: AlertCircle,
    className: "bg-error-soft text-error",
  },
  {
    title: "Information",
    description: "A new project update is available.",
    icon: Info,
    className: "bg-info-soft text-info",
  },
] as const;

const surfaces = [
  {
    label: "Background",
    className: "bg-background",
  },
  {
    label: "Surface",
    className: "bg-surface",
  },
  {
    label: "Elevated",
    className: "bg-surface-elevated",
  },
] as const;

const shadows = [
  { label: "Extra Small", className: "shadow-shank-xs" },
  { label: "Small", className: "shadow-shank-sm" },
  { label: "Medium", className: "shadow-shank-md" },
  { label: "Large", className: "shadow-shank-lg" },
  { label: "Extra Large", className: "shadow-shank-xl" },
  { label: "2XL", className: "shadow-shank-2xl" },
] as const;

const radii = [
  { label: "XS", className: "rounded-xs" },
  { label: "SM", className: "rounded-sm" },
  { label: "MD", className: "rounded-md" },
  { label: "LG", className: "rounded-lg" },
  { label: "XL", className: "rounded-xl" },
  { label: "2XL", className: "rounded-2xl" },
  { label: "3XL", className: "rounded-3xl" },
  { label: "Full", className: "rounded-full" },
] as const;

const gradients = [
  {
    label: "Brand",
    className: "bg-gradient-brand",
  },
  {
    label: "Highlight",
    className: "bg-gradient-highlight",
  },
  {
    label: "Surface",
    className: "bg-gradient-surface",
  },
  {
    label: "Spotlight",
    className: "bg-gradient-spotlight",
  },
] as const;

export function TokenPreview() {
  return (
    <div className="space-y-12">

      {/* Semantic Colors */}

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">
          Semantic Colors
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {statuses.map(
            ({ title, description, icon: Icon, className }) => (
              <div
                key={title}
                className={cn(
                  "flex items-start gap-component-gap",
                  "rounded-xl p-component-padding",
                  className,
                )}
              >
                <Icon
                  className="mt-0.5 size-5 shrink-0"
                  aria-hidden="true"
                />

                <div className="space-y-1">
                  <p className="font-bold">{title}</p>
                  <p className="text-sm">{description}</p>
                </div>
              </div>
            ),
          )}
        </div>
      </section>

      {/* Surfaces */}

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">
          Surface Colors
        </h2>

        <div className="grid gap-4 sm:grid-cols-3">
          {surfaces.map(({ label, className }) => (
            <div
              key={label}
              className={cn(
                "rounded-xl border border-border p-6",
                className,
              )}
            >
              <p className="font-semibold">{label}</p>

              <p className="mt-2 text-sm text-foreground-muted">
                Secondary text
              </p>

              <p className="mt-1 text-xs text-foreground-subtle">
                Supporting text
              </p>

              <p className="mt-3 text-sm font-semibold text-accent-text">
                Accent text
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Shadows */}

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">
          Elevation and Shadows
        </h2>

        <div className="grid gap-6 sm:grid-cols-3">
          {shadows.map(({ label, className }) => (
            <div
              key={label}
              className={cn(
                "rounded-xl border border-border",
                "bg-surface p-6 text-center",
                className,
              )}
            >
              <p className="text-sm font-semibold">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Border Radius */}

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">
          Border Radius
        </h2>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {radii.map(({ label, className }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-3"
            >
              <div
                className={cn(
                  "size-20 border border-accent-text",
                  "bg-accent-soft",
                  className,
                )}
              />

              <p className="text-sm text-foreground-muted">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Gradients */}

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">
          Gradients
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {gradients.map(({ label, className }) => (
            <div
              key={label}
              className="space-y-2"
            >
              <div
                className={cn(
                  "h-28 rounded-xl border border-border",
                  className,
                )}
              />

              <p className="text-sm font-medium">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Effects */}

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">
          Interactive Effects
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            className={cn(
              "min-h-28 rounded-xl border border-border",
              "bg-surface p-6 text-accent-text",
              "transition-shadow duration-normal ease-shank",
              "hover:glow-md focus-visible:glow-md",
            )}
          >
            Hover or focus for glow
          </button>

          <button
            type="button"
            className={cn(
              "min-h-28 rounded-xl border border-border",
              "bg-surface p-6",
              "transition-[transform,border-color]",
              "duration-normal ease-shank",
              "hover:-translate-y-1",
              "hover:border-accent-text",
              "active:scale-95",
              "motion-reduce:transform-none",
            )}
          >
            Hover lift and press
          </button>
        </div>
      </section>

    </div>
  );
}
