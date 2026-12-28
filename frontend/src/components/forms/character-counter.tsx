
import { cn } from "@/lib/utils";

interface CharacterCounterProps {
  id?: string;
  value: string;
  maxLength: number;
  className?: string;
}

export function CharacterCounter({
  id,
  value,
  maxLength,
  className,
}: CharacterCounterProps) {
  const count = value.length;
  const exceeded = count > maxLength;
  const nearLimit = count >= maxLength * 0.9;

  return (
    <span
      id={id}
      className={cn(
        "block text-end text-xs tabular-nums",
        exceeded
          ? "text-error"
          : nearLimit
            ? "text-warning"
            : "text-foreground-muted",
        className,
      )}
    >
      {count} / {maxLength} characters
    </span>
  );
}

export type { CharacterCounterProps };
