
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export interface CardSkeletonProps {
  showImage?: boolean;
  showAction?: boolean;
  className?: string;
}

export function CardSkeleton({
  showImage = true,
  showAction = true,
  className,
}: CardSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "space-y-4 rounded-2xl",
        "border border-border bg-surface p-5",
        className,
      )}
    >
      {showImage && (
        <Skeleton className="aspect-video w-full rounded-xl" />
      )}

      <Skeleton className="h-6 w-3/4" />

      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-2/3" />
      </div>

      <div className="flex gap-2">
        <Skeleton className="h-6 w-16 rounded-full" />
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>

      {showAction && (
        <Skeleton className="h-11 w-full rounded-lg" />
      )}
    </div>
  );
}