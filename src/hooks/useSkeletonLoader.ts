import { useState, useEffect } from "react";

interface UseSkeletonLoaderProps {
  images: string[];
  showSkeletonFor?: number;
}

export const useSkeletonLoader = ({
  images,
  showSkeletonFor = 6000,
}: UseSkeletonLoaderProps) => {
  const [showSkeleton, setShowSkeleton] = useState(true);

  useEffect(() => {
    if (images.length > 0) {
      setShowSkeleton(false);
      return;
    }

    const timer = setTimeout(() => {
      setShowSkeleton(false);
    }, showSkeletonFor);

    return () => clearTimeout(timer);
  }, [showSkeletonFor, images]);

  return { showSkeleton };
};
