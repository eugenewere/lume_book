import React, { forwardRef } from "react";
import { cn } from "../../../../utils/cn";
import { BaseComponentProps, Size } from "../../types";

export interface HeadingProps extends BaseComponentProps {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  size?: Size | "2xl" | "3xl" | "4xl";
  variant?: "default" | "gradient" | "muted" | "accent";
  align?: "left" | "center" | "right";
  weight?: "normal" | "medium" | "semibold" | "bold" | "extrabold";
  children: React.ReactNode;
}

const sizeClasses: Record<HeadingProps["size"] & string, string> = {
  xs: "text-sm md:text-base",
  sm: "text-base md:text-lg",
  md: "text-lg md:text-xl",
  lg: "text-xl md:text-2xl",
  xl: "text-2xl md:text-3xl",
  "2xl": "text-3xl md:text-4xl",
  "3xl": "text-4xl md:text-5xl lg:text-6xl",
  "4xl": "text-5xl md:text-6xl lg:text-7xl",
};

const defaultSizeMapping: Record<
  HeadingProps["as"] & string,
  HeadingProps["size"] & string
> = {
  h1: "3xl",
  h2: "2xl",
  h3: "xl",
  h4: "lg",
  h5: "md",
  h6: "sm",
};

const variantClasses: Record<HeadingProps["variant"] & string, string> = {
  default: "text-white",
  gradient:
    "bg-gradient-to-r from-primary-200 via-blue-200 to-purple-200 bg-clip-text text-transparent",
  muted: "text-gray-400",
  accent: "text-primary-400",
};

const alignClasses: Record<HeadingProps["align"] & string, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

const weightClasses: Record<HeadingProps["weight"] & string, string> = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
  extrabold: "font-extrabold",
};

export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  (
    {
      as = "h2",
      size,
      variant = "default",
      align = "left",
      weight = "bold",
      className,
      children,
      ...props
    },
    ref
  ) => {
    const Component = as;
    const finalSize = size || defaultSizeMapping[as];

    const classes = cn(
      "leading-tight tracking-tight",
      sizeClasses[finalSize],
      variantClasses[variant],
      alignClasses[align],
      weightClasses[weight],
      className
    );

    return (
      <Component ref={ref} className={classes} {...props}>
        {children}
      </Component>
    );
  }
);

Heading.displayName = "Heading";

// Specific heading exports for convenience
export const H1 = forwardRef<HTMLHeadingElement, Omit<HeadingProps, "as">>(
  (props, ref) => <Heading ref={ref} as="h1" {...props} />
);

export const H2 = forwardRef<HTMLHeadingElement, Omit<HeadingProps, "as">>(
  (props, ref) => <Heading ref={ref} as="h2" {...props} />
);

export const H3 = forwardRef<HTMLHeadingElement, Omit<HeadingProps, "as">>(
  (props, ref) => <Heading ref={ref} as="h3" {...props} />
);

export const H4 = forwardRef<HTMLHeadingElement, Omit<HeadingProps, "as">>(
  (props, ref) => <Heading ref={ref} as="h4" {...props} />
);

export const H5 = forwardRef<HTMLHeadingElement, Omit<HeadingProps, "as">>(
  (props, ref) => <Heading ref={ref} as="h5" {...props} />
);

export const H6 = forwardRef<HTMLHeadingElement, Omit<HeadingProps, "as">>(
  (props, ref) => <Heading ref={ref} as="h6" {...props} />
);

H1.displayName = "H1";
H2.displayName = "H2";
H3.displayName = "H3";
H4.displayName = "H4";
H5.displayName = "H5";
H6.displayName = "H6";
