import React, { forwardRef, HTMLAttributes } from "react";
import { cn } from "../../../../utils/cn";
import { Size, BaseComponentProps } from "../../types";

export interface SkeletonProps
  extends HTMLAttributes<HTMLDivElement>,
    BaseComponentProps {
  variant?: "default" | "circular" | "rectangular" | "text";
  size?: Size;
  width?: string | number;
  height?: string | number;
  aspectRatio?: "1:1" | "4:3" | "16:9" | "21:9";
  animation?: "pulse" | "wave" | "none";
  lines?: number; // For text skeleton
}

const sizeClasses: Record<Size, string> = {
  xs: "h-3",
  sm: "h-4",
  md: "h-6",
  lg: "h-8",
  xl: "h-12",
  "2xl": "h-16",
};

const aspectRatioClasses = {
  "1:1": "aspect-square",
  "4:3": "aspect-[4/3]",
  "16:9": "aspect-[16/9]",
  "21:9": "aspect-[21/9]",
};

const variantClasses = {
  default: "rounded-lg",
  circular: "rounded-full",
  rectangular: "rounded",
  text: "rounded",
};

const animationClasses = {
  pulse: "animate-pulse",
  wave: "animate-skeleton-wave",
  none: "",
};

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  (
    {
      className,
      variant = "default",
      size = "md",
      width,
      height,
      aspectRatio,
      animation = "wave",
      lines = 1,
      style,
      ...props
    },
    ref
  ) => {
    const baseClasses = cn(
      // Apply background only for non-wave animations since wave controls its own background
      animation !== "wave" && "bg-slate-100 dark:bg-slate-800",
      variantClasses[variant],
      animationClasses[animation],
      !width && !height && !aspectRatio && sizeClasses[size],
      aspectRatio && aspectRatioClasses[aspectRatio],
      className
    );

    const inlineStyles = {
      width: width || undefined,
      height: height || undefined,
      ...style,
    };

    // For text variant with multiple lines
    if (variant === "text" && lines > 1) {
      return (
        <div className="space-y-3">
          {Array.from({ length: lines }).map((_, index) => (
            <div
              key={index}
              className={cn(
                baseClasses,
                index === lines - 1 && "w-4/5" // Last line shorter
              )}
              style={inlineStyles}
            />
          ))}
        </div>
      );
    }

    return (
      <div ref={ref} className={baseClasses} style={inlineStyles} {...props} />
    );
  }
);

Skeleton.displayName = "Skeleton";
