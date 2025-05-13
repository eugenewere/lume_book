import { forwardRef, ImgHTMLAttributes, useState, useEffect } from "react";
import { cn } from "../../../utils/cn";

export interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallback?: string;
  aspectRatio?: "1:1" | "4:3" | "16:9" | "21:9";
}

/**
 * Optimized Image component with lazy loading, responsive sizes, and fallback
 */
export const Image = forwardRef<HTMLImageElement, ImageProps>(
  ({ className, fallback, aspectRatio, alt = "", ...props }, ref) => {
    const [loaded, setLoaded] = useState(false);
    const [error, setError] = useState(false);

    useEffect(() => {
      // Reset states when src changes
      if (props.src) {
        setLoaded(false);
        setError(false);
      }
    }, [props.src]);

    const aspectRatioClass = {
      "1:1": "aspect-square",
      "4:3": "aspect-[4/3]",
      "16:9": "aspect-[16/9]",
      "21:9": "aspect-[21/9]",
    };

    return (
      <div
        className={cn(
          "overflow-hidden bg-gray-100 dark:bg-gray-800",
          aspectRatio && aspectRatioClass[aspectRatio],
          className
        )}
      >
        {!error ? (
          <img
            ref={ref}
            className={cn(
              "h-full w-full object-cover transition-opacity",
              !loaded && "opacity-0"
            )}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => {
              setError(true);
              setLoaded(true);
            }}
            alt={alt}
            {...props}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gray-200 p-4 dark:bg-gray-700">
            {fallback ? (
              <img
                src={fallback}
                alt={alt}
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Image failed to load
              </span>
            )}
          </div>
        )}
      </div>
    );
  }
);
