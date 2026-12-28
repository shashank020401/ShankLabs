
import {
  CheckCircle2,
  CircleAlert,
  CircleDashed,
  Clock3,
  FileText,
  Info,
  LoaderCircle,
  ShieldCheck,
  XCircle,
  type LucideIcon,
} from "lucide-react";

import {
  Badge,
  type BadgeProps,
} from "@/components/ui/badge";

import { cn } from "@/lib/utils";

type Status =
  | "active"
  | "inactive"
  | "completed"
  | "pending"
  | "in-progress"
  | "failed"
  | "draft"
  | "verified"
  | "unverified"
  | "coming-soon";

interface StatusConfig {
  label: string;
  variant: NonNullable<BadgeProps["variant"]>;
  icon: LucideIcon;
}

const STATUS_CONFIG: Record<Status, StatusConfig> = {
  active: {
    label: "Active",
    variant: "success",
    icon: CheckCircle2,
  },

  inactive: {
    label: "Inactive",
    variant: "neutral",
    icon: CircleDashed,
  },

  completed: {
    label: "Completed",
    variant: "success",
    icon: CheckCircle2,
  },

  pending: {
    label: "Pending",
    variant: "warning",
    icon: Clock3,
  },

  "in-progress": {
    label: "In Progress",
    variant: "info",
    icon: LoaderCircle,
  },

  failed: {
    label: "Failed",
    variant: "error",
    icon: XCircle,
  },

  draft: {
    label: "Draft",
    variant: "neutral",
    icon: FileText,
  },

  verified: {
    label: "Verified",
    variant: "success",
    icon: ShieldCheck,
  },

  unverified: {
    label: "Unverified",
    variant: "warning",
    icon: CircleAlert,
  },

  "coming-soon": {
    label: "Coming Soon",
    variant: "info",
    icon: Info,
  },
};

interface StatusBadgeProps
  extends Omit<
    BadgeProps,
    "variant" | "children" | "asChild"
  > {
  status: Status;
  showIcon?: boolean;
  animated?: boolean;
  label?: string;
}

export function StatusBadge({
  status,
  showIcon = true,
  animated = false,
  label,
  className,
  ...props
}: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  const Icon = config.icon;

  return (
    <Badge
      {...props}
      variant={config.variant}
      className={className}
    >
      {showIcon && (
        <Icon
          className={cn(
            "size-3",
            animated &&
              status === "in-progress" &&
              "motion-safe:animate-spin",
          )}
          aria-hidden="true"
        />
      )}

      {label ?? config.label}
    </Badge>
  );
}

export type { Status, StatusBadgeProps };
