import React, { forwardRef } from "react";
import { cn } from "../../../../utils/cn";
import { BaseComponentProps, Size } from "../../types";

export interface TextProps extends BaseComponentProps {
  as?: "p" | "span" | "div" | "small" | "strong" | "em";
  size?: Size;
  variant?: "default" | "muted" | "accent" | "error" | "success" | "warning";
  align?: "left" | "center" | "right" | "justify";
  weight?: "normal" | "medium" | "semibold" | "bold";
  italic?: boolean;
  children: React.ReactNode;
}

const sizeClasses: Record<Size, string> = {
  xs: "text-xs",
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
};

const variantClasses: Record<TextProps["variant"] & string, string> = {
  default: "text-gray-300",
  muted: "text-gray-400",
  accent: "text-primary-400",
  error: "text-red-400",
  success: "text-green-400",
  warning: "text-amber-400",
};

const alignClasses: Record<TextProps["align"] & string, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
  justify: "text-justify",
};

const weightClasses: Record<TextProps["weight"] & string, string> = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
};

export const Text = forwardRef<
  HTMLParagraphElement | HTMLSpanElement | HTMLDivElement,
  TextProps
>(
  (
    {
      as = "p",
      size = "md",
      variant = "default",
      align = "left",
      weight = "normal",
      italic = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const Component = as as any;

    const classes = cn(
      "leading-relaxed",
      sizeClasses[size],
      variantClasses[variant],
      alignClasses[align],
      weightClasses[weight],
      italic && "italic",
      className
    );

    return (
      <Component ref={ref} className={classes} {...props}>
        {children}
      </Component>
    );
  }
);

Text.displayName = "Text";

// Convenience components
export const Paragraph = forwardRef<
  HTMLParagraphElement,
  Omit<TextProps, "as">
>((props, ref) => <Text ref={ref} as="p" {...props} />);

export const Span = forwardRef<HTMLSpanElement, Omit<TextProps, "as">>(
  (props, ref) => <Text ref={ref} as="span" {...props} />
);

export const Small = forwardRef<HTMLElement, Omit<TextProps, "as" | "size">>(
  (props, ref) => <Text ref={ref} as="small" size="sm" {...props} />
);

Paragraph.displayName = "Paragraph";
Span.displayName = "Span";
Small.displayName = "Small";
