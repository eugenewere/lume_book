import { FC } from "react";
import { Card, Skeleton } from "../../ui";

export const BookCardSkeleton: FC = () => {
  return (
    <div className="group px-1 sm:px-4">
      <Card variant="elevated" padding="none" className="overflow-visible">
        <div className="relative overflow-hidden rounded-t-lg mb-3">
          {/* Image skeleton */}
          <Skeleton
            variant="rectangular"
            aspectRatio="4:3"
            animation="wave"
            className="w-full h-40 md:h-48 lg:h-60"
          />

          {/* Badge skeleton */}
          <div className="absolute top-2 right-2">
            <Skeleton
              variant="default"
              animation="wave"
              className="h-6 w-16 rounded-full bg-white/20"
            />
          </div>
        </div>

        <div className="px-3 pb-3">
          {/* Title skeleton */}
          <Skeleton
            variant="text"
            animation="wave"
            className="h-5 w-3/4 mb-2 bg-gray-200 dark:bg-gray-700"
          />

          {/* Category skeleton */}
          <Skeleton
            variant="text"
            animation="wave"
            className="h-3 w-1/2 bg-gray-100 dark:bg-gray-800"
          />
        </div>
      </Card>
    </div>
  );
};
