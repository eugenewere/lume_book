import React, { forwardRef, ButtonHTMLAttributes } from "react";
import { cn } from "../../../../utils/cn";
import { Size, ButtonVariant, InteractiveComponentProps } from "../../types";
import { Loader2 } from "lucide-react";

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled">,
    InteractiveComponentProps {
  variant?: ButtonVariant;
  size?: Size;
  colorScheme?:
    | "primary"
    | "secondary"
    | "danger"
    | "success"
    | "warning"
    | "neutral";
  isLoading?: boolean;
  loadingText?: string;
  leftIcon?: React.ReactElement;
  rightIcon?: React.ReactElement;
  iconSpacing?: Size;
  fullWidth?: boolean;
  isRound?: boolean;
  asChild?: boolean;
}

const sizeClasses: Record<Size, string> = {
  xs: "h-6 px-2 text-xs",
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-base",
  lg: "h-12 px-6 text-lg",
  xl: "h-14 px-8 text-xl",
  "2xl": "h-16 px-10 text-2xl",
};

const iconSpacingClasses: Record<Size, string> = {
  xs: "gap-1",
  sm: "gap-1.5",
  md: "gap-2",
  lg: "gap-2.5",
  xl: "gap-3",
  "2xl": "gap-4",
};

const getVariantClasses = (
  variant: ButtonVariant,
  colorScheme: ButtonProps["colorScheme"]
): string => {
  const baseTransition = "transition-all duration-200 ease-in-out";

  const colorSchemes = {
    primary: {
      solid:
        "bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800 focus-visible:ring-primary-500",
      outline:
        "border-2 border-primary-600 text-primary-600 hover:bg-primary-50 active:bg-primary-100 focus-visible:ring-primary-500",
      ghost:
        "text-primary-600 hover:bg-primary-50 active:bg-primary-100 focus-visible:ring-primary-500",
      link: "text-primary-600 hover:text-primary-700 underline-offset-4 hover:underline focus-visible:ring-primary-500",
    },
    secondary: {
      solid:
        "bg-secondary-600 text-white hover:bg-secondary-700 active:bg-secondary-800 focus-visible:ring-secondary-500",
      outline:
        "border-2 border-secondary-600 text-secondary-600 hover:bg-secondary-50 active:bg-secondary-100 focus-visible:ring-secondary-500",
      ghost:
        "text-secondary-600 hover:bg-secondary-50 active:bg-secondary-100 focus-visible:ring-secondary-500",
      link: "text-secondary-600 hover:text-secondary-700 underline-offset-4 hover:underline focus-visible:ring-secondary-500",
    },
    danger: {
      solid:
        "bg-red-600 text-white hover:bg-red-700 active:bg-red-800 focus-visible:ring-red-500",
      outline:
        "border-2 border-red-600 text-red-600 hover:bg-red-50 active:bg-red-100 focus-visible:ring-red-500",
      ghost:
        "text-red-600 hover:bg-red-50 active:bg-red-100 focus-visible:ring-red-500",
      link: "text-red-600 hover:text-red-700 underline-offset-4 hover:underline focus-visible:ring-red-500",
    },
    success: {
      solid:
        "bg-green-600 text-white hover:bg-green-700 active:bg-green-800 focus-visible:ring-green-500",
      outline:
        "border-2 border-green-600 text-green-600 hover:bg-green-50 active:bg-green-100 focus-visible:ring-green-500",
      ghost:
        "text-green-600 hover:bg-green-50 active:bg-green-100 focus-visible:ring-green-500",
      link: "text-green-600 hover:text-green-700 underline-offset-4 hover:underline focus-visible:ring-green-500",
    },
    warning: {
      solid:
        "bg-amber-600 text-white hover:bg-amber-700 active:bg-amber-800 focus-visible:ring-amber-500",
      outline:
        "border-2 border-amber-600 text-amber-600 hover:bg-amber-50 active:bg-amber-100 focus-visible:ring-amber-500",
      ghost:
        "text-amber-600 hover:bg-amber-50 active:bg-amber-100 focus-visible:ring-amber-500",
      link: "text-amber-600 hover:text-amber-700 underline-offset-4 hover:underline focus-visible:ring-amber-500",
    },
    neutral: {
      solid:
        "bg-gray-600 text-white hover:bg-gray-700 active:bg-gray-800 focus-visible:ring-gray-500",
      outline:
        "border-2 border-gray-600 text-gray-600 hover:bg-gray-50 active:bg-gray-100 focus-visible:ring-gray-500",
      ghost:
        "text-gray-600 hover:bg-gray-50 active:bg-gray-100 focus-visible:ring-gray-500",
      link: "text-gray-600 hover:text-gray-700 underline-offset-4 hover:underline focus-visible:ring-gray-500",
    },
  };

  return cn(baseTransition, colorSchemes[colorScheme || "primary"][variant]);
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "solid",
      size = "md",
      colorScheme = "primary",
      isLoading = false,
      loadingText,
      disabled,
      leftIcon,
      rightIcon,
      iconSpacing = "md",
      fullWidth = false,
      isRound = false,
      asChild = false,
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;

    const baseClasses = cn(
      // Base styles
      "inline-flex items-center justify-center font-medium",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
      "disabled:cursor-not-allowed disabled:opacity-50",
      // Conditional styles
      variant !== "link" && "rounded-md",
      isRound && "!rounded-full",
      fullWidth && "w-full",
      // Size classes
      sizeClasses[size],
      iconSpacingClasses[iconSpacing],
      // Variant classes
      getVariantClasses(variant, colorScheme),
      className
    );

    const content = (
      <>
        {isLoading && (
          <Loader2
            className="animate-spin"
            size={size === "xs" ? 14 : size === "sm" ? 16 : 18}
          />
        )}
        {!isLoading &&
          leftIcon &&
          React.cloneElement(leftIcon, {
            className: cn("shrink-0", (leftIcon.props as any)?.className),
            size: size === "xs" ? 14 : size === "sm" ? 16 : 18,
          } as any)}
        {isLoading && loadingText ? loadingText : children}
        {!isLoading &&
          rightIcon &&
          React.cloneElement(rightIcon, {
            className: cn("shrink-0", (rightIcon.props as any)?.className),
            size: size === "xs" ? 14 : size === "sm" ? 16 : 18,
          } as any)}
      </>
    );

    if (asChild) {
      return (
        <span className={baseClasses} aria-disabled={isDisabled}>
          {content}
        </span>
      );
    }

    return (
      <button
        ref={ref}
        className={baseClasses}
        disabled={isDisabled}
        {...props}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = "Button";
