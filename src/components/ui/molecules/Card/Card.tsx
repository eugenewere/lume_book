import React, { forwardRef, HTMLAttributes } from "react";
import { cn } from "../../../../utils/cn";
import { BaseComponentProps, Size } from "../../types";

export interface CardProps
  extends HTMLAttributes<HTMLDivElement>,
    BaseComponentProps {
  variant?: "elevated" | "outline" | "filled" | "unstyled";
  size?: Size;
  isHoverable?: boolean;
  isPressable?: boolean;
  shadow?: "none" | "sm" | "md" | "lg" | "xl" | "2xl";
  radius?: "none" | "sm" | "md" | "lg" | "xl" | "full";
  padding?: Size | "none";
}

export interface CardHeaderProps
  extends HTMLAttributes<HTMLDivElement>,
    BaseComponentProps {
  avatar?: React.ReactNode;
  action?: React.ReactNode;
}

export interface CardBodyProps
  extends HTMLAttributes<HTMLDivElement>,
    BaseComponentProps {
  padding?: Size | "none";
}

export interface CardFooterProps
  extends HTMLAttributes<HTMLDivElement>,
    BaseComponentProps {
  justify?: "start" | "center" | "end" | "between";
}

const paddingClasses: Record<Size | "none", string> = {
  none: "",
  xs: "p-2",
  sm: "p-3",
  md: "p-4",
  lg: "p-6",
  xl: "p-8",
  '2xl': "p-8",
};

const shadowClasses = {
  none: "",
  sm: "shadow-sm",
  md: "shadow-md",
  lg: "shadow-lg",
  xl: "shadow-xl",
  "2xl": "shadow-2xl",
};

const radiusClasses = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  full: "rounded-full",
};

const variantClasses = {
  elevated: "bg-white dark:bg-gray-800 shadow-md",
  outline:
    "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700",
  filled: "bg-gray-100 dark:bg-gray-700",
  unstyled: "",
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = "elevated",
      size = "md",
      isHoverable = false,
      isPressable = false,
      shadow,
      radius = "lg",
      padding = "md",
      children,
      ...props
    },
    ref
  ) => {
    const baseClasses = cn(
      "relative overflow-hidden transition-all duration-200",
      variantClasses[variant],
      radiusClasses[radius],
      paddingClasses[padding],
      shadow && shadowClasses[shadow],
      isHoverable && "hover:shadow-lg hover:-translate-y-1",
      isPressable && "cursor-pointer active:scale-[0.98]",
      className
    );

    return (
      <div ref={ref} className={baseClasses} {...props}>
        {children}
      </div>
    );
  }
);

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, avatar, action, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex items-center justify-between", className)}
        {...props}
      >
        <div className="flex items-center gap-4">
          {avatar && <div className="flex-shrink-0">{avatar}</div>}
          <div className="flex-1">{children}</div>
        </div>
        {action && <div className="flex-shrink-0">{action}</div>}
      </div>
    );
  }
);

export const CardBody = forwardRef<HTMLDivElement, CardBodyProps>(
  ({ className, padding, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          padding !== undefined && paddingClasses[padding],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, justify = "end", children, ...props }, ref) => {
    const justifyClasses = {
      start: "justify-start",
      center: "justify-center",
      end: "justify-end",
      between: "justify-between",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-2",
          justifyClasses[justify],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";
CardHeader.displayName = "CardHeader";
CardBody.displayName = "CardBody";
CardFooter.displayName = "CardFooter";
