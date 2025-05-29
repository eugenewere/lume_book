import React, { forwardRef, HTMLAttributes } from "react";
import { cn } from "../../../../utils/cn";
import { Size, BaseComponentProps } from "../../types";

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    BaseComponentProps {
  variant?: "solid" | "outline" | "subtle";
  colorScheme?:
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "danger"
    | "info"
    | "neutral";
  size?: Extract<Size, "xs" | "sm" | "md" | "lg">;
  isRounded?: boolean;
}

const sizeClasses: Record<Extract<Size, "xs" | "sm" | "md" | "lg">, string> = {
  xs: "px-1.5 py-0.5 text-xs",
  sm: "px-2 py-0.5 text-sm",
  md: "px-2.5 py-1 text-sm",
  lg: "px-3 py-1.5 text-base",
};

const getVariantClasses = (
  variant: BadgeProps["variant"],
  colorScheme: BadgeProps["colorScheme"]
): string => {
  const colorSchemes = {
    primary: {
      solid: "bg-primary-600 text-white",
      outline: "border border-primary-600 text-primary-600",
      subtle:
        "bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-200",
    },
    secondary: {
      solid: "bg-secondary-600 text-white",
      outline: "border border-secondary-600 text-secondary-600",
      subtle:
        "bg-secondary-100 text-secondary-800 dark:bg-secondary-900/30 dark:text-secondary-200",
    },
    success: {
      solid: "bg-green-600 text-white",
      outline: "border border-green-600 text-green-600",
      subtle:
        "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200",
    },
    warning: {
      solid: "bg-yellow-600 text-white",
      outline: "border border-yellow-600 text-yellow-600",
      subtle:
        "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200",
    },
    danger: {
      solid: "bg-red-600 text-white",
      outline: "border border-red-600 text-red-600",
      subtle: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200",
    },
    info: {
      solid: "bg-blue-600 text-white",
      outline: "border border-blue-600 text-blue-600",
      subtle:
        "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200",
    },
    neutral: {
      solid: "bg-gray-600 text-white",
      outline: "border border-gray-600 text-gray-600",
      subtle: "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200",
    },
  };

  return colorSchemes[colorScheme || "neutral"][variant || "solid"];
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      className,
      variant = "solid",
      colorScheme = "neutral",
      size = "sm",
      isRounded = false,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center font-medium",
          isRounded ? "rounded-full" : "rounded-md",
          sizeClasses[size],
          getVariantClasses(variant, colorScheme),
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";
