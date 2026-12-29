
import { Grid } from "@/components/layout";

import { CardSkeleton } from "./card-skeleton";

export interface CardGridSkeletonProps {
  count?: number;
  label?: string;
}

export function CardGridSkeleton({
  count = 3,
  label = "Loading content",
}: CardGridSkeletonProps) {
  return (
    <div role="status">
      <span className="sr-only">
        {label}
      </span>

      <Grid columns="three">
        {Array.from(
          { length: count },
          (_, index) => (
            <CardSkeleton key={index} />
          ),
        )}
      </Grid>
    </div>
  );
}