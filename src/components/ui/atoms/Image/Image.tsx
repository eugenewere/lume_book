import {
  forwardRef,
  ImgHTMLAttributes,
  useState,
  useEffect,
  useRef,
} from "react";
import { cn } from "../../../../utils/cn";

export interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallback?: string;
  aspectRatio?: "1:1" | "4:3" | "16:9" | "21:9";
}

/**
 * Optimized Image component with lazy loading, responsive sizes, and fallback
 */
export const Image = forwardRef<HTMLImageElement, ImageProps>(
  ({ className, fallback, aspectRatio, alt = "", ...props }, ref) => {
    const [error, setError] = useState(false);
    const imgRef = useRef<HTMLImageElement>(null);

    // Combine refs
    const combinedRef = (node: HTMLImageElement) => {
      imgRef.current = node;
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    };

    useEffect(() => {
      // Reset error state when src changes
      if (props.src) {
        setError(false);
      }
    }, [props.src]);

    const handleError = () => {
      setError(true);
    };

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
        {status !== "error" ? (
          <img
            ref={combinedRef}
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
            onError={handleError}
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

Image.displayName = "Image";
