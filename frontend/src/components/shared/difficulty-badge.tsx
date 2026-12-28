
import {
  Badge,
  type BadgeProps,
} from "@/components/ui/badge";

type Difficulty =
  | "beginner"
  | "intermediate"
  | "advanced";

const DIFFICULTY_CONFIG = {
  beginner: {
    label: "Beginner",
    variant: "success",
    level: 1,
  },

  intermediate: {
    label: "Intermediate",
    variant: "warning",
    level: 2,
  },

  advanced: {
    label: "Advanced",
    variant: "error",
    level: 3,
  },
} as const;

interface DifficultyBadgeProps
  extends Omit<
    BadgeProps,
    "variant" | "children" | "asChild"
  > {
  difficulty: Difficulty;
  showIndicator?: boolean;
}

export function DifficultyBadge({
  difficulty,
  showIndicator = true,
  ...props
}: DifficultyBadgeProps) {
  const config = DIFFICULTY_CONFIG[difficulty];

  return (
    <Badge {...props} variant={config.variant}>
      {showIndicator && (
        <span
          className="inline-flex h-3 items-end gap-0.5"
          aria-hidden="true"
        >
          {[1, 2, 3].map((level) => (
            <span
              key={level}
              className="w-0.5 rounded-full bg-current"
              style={{
                height: `${level * 4}px`,
                opacity:
                  level <= config.level ? 1 : 0.25,
              }}
            />
          ))}
        </span>
      )}

      {config.label}
    </Badge>
  );
}

export type {
  Difficulty,
  DifficultyBadgeProps,
};
