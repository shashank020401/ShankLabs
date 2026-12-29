
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export interface ProgressBarProps {
  value: number;
  label: string;
  showValue?: boolean;
  size?: "sm" | "md" | "lg";
  tone?: "default" | "success" | "warning" | "error";
  className?: string;
}

const sizes = {
  sm: "h-[var(--progress-height-sm)]",
  md: "h-[var(--progress-height-md)]",
  lg: "h-[var(--progress-height-lg)]",
};

const tones = {
  default:
    "[&>[data-slot=progress-indicator]]:bg-accent-text",
  success:
    "[&>[data-slot=progress-indicator]]:bg-success",
  warning:
    "[&>[data-slot=progress-indicator]]:bg-warning",
  error:
    "[&>[data-slot=progress-indicator]]:bg-error",
};

export function ProgressBar({
  value,
  label,
  showValue = true,
  size = "md",
  tone = "default",
  className,
}: ProgressBarProps) {
  const normalizedValue = Number.isFinite(value)
    ? Math.min(100, Math.max(0, value))
    : 0;

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between gap-3">
        <span className="text-body-sm font-semibold">
          {label}
        </span>

        {showValue && (
          <span
            aria-hidden="true"
            className="text-body-sm font-semibold tabular-nums text-foreground-muted"
          >
            {Math.round(normalizedValue)}%
          </span>
        )}
      </div>

      <Progress
        value={normalizedValue}
        aria-label={label}
        className={cn(
          sizes[size],
          tones[tone],
        )}
      />
    </div>
  );
}