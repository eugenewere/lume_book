import React, { forwardRef, TextareaHTMLAttributes } from "react";
import { cn } from "../../../../utils/cn";
import { Size, InteractiveComponentProps, FormFieldProps } from "../../types";

export interface TextAreaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "disabled">,
    InteractiveComponentProps,
    FormFieldProps {
  size?: Size;
  variant?: "outline" | "filled" | "flushed" | "unstyled";
  isInvalid?: boolean;
  isReadOnly?: boolean;
  resize?: "none" | "vertical" | "horizontal" | "both";
}

const sizeClasses: Record<Size, string> = {
  xs: "px-2 py-1 text-xs",
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-5 py-2.5 text-lg",
  xl: "px-6 py-3 text-xl",
  "2xl": "px-8 py-4 text-2xl",
};

const variantClasses = {
  outline:
    "border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:border-gray-400 dark:hover:border-gray-500",
  filled:
    "border border-transparent bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600",
  flushed:
    "border-b border-gray-300 dark:border-gray-600 rounded-none px-0 hover:border-gray-400 dark:hover:border-gray-500",
  unstyled: "border-none bg-transparent p-0",
};

const resizeClasses = {
  none: "resize-none",
  vertical: "resize-y",
  horizontal: "resize-x",
  both: "resize",
};

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      className,
      size = "md",
      variant = "outline",
      label,
      error,
      helperText,
      required,
      name,
      id,
      isInvalid,
      isReadOnly,
      disabled,
      resize = "vertical",
      rows = 4,
      "aria-label": ariaLabel,
      "aria-describedby": ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const hasError = Boolean(error) || isInvalid;
    const textareaId = id || name || label?.toLowerCase().replace(/\s+/g, "-");

    const baseTextAreaClasses = cn(
      "w-full transition-all duration-200 placeholder:text-gray-400 dark:placeholder:text-gray-500",
      "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900",
      "disabled:cursor-not-allowed disabled:opacity-50",
      variant !== "unstyled" && "rounded-md",
      sizeClasses[size],
      variantClasses[variant],
      resizeClasses[resize],
      hasError &&
        variant !== "unstyled" &&
        "border-red-500 dark:border-red-400 focus:ring-red-500",
      isReadOnly && "cursor-default",
      className
    );

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={textareaId}
            className={cn(
              "mb-2 block font-medium text-gray-700 dark:text-gray-300",
              size === "xs" && "text-xs",
              size === "sm" && "text-sm",
              size === "md" && "text-base",
              size === "lg" && "text-lg",
              size === "xl" && "text-xl"
            )}
          >
            {label}
            {required && <span className="ml-1 text-red-500">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          name={name}
          rows={rows}
          className={baseTextAreaClasses}
          disabled={disabled}
          readOnly={isReadOnly}
          required={required}
          aria-invalid={hasError}
          aria-label={ariaLabel || label}
          aria-describedby={
            ariaDescribedBy ||
            (error
              ? `${textareaId}-error`
              : helperText
              ? `${textareaId}-helper`
              : undefined)
          }
          {...props}
        />
        {error && (
          <p
            id={`${textareaId}-error`}
            className={cn(
              "mt-1 text-red-600 dark:text-red-400",
              size === "xs" && "text-xs",
              size === "sm" && "text-sm",
              size === "md" && "text-sm",
              size === "lg" && "text-base",
              size === "xl" && "text-lg"
            )}
          >
            {error}
          </p>
        )}
        {helperText && !error && (
          <p
            id={`${textareaId}-helper`}
            className={cn(
              "mt-1 text-gray-500 dark:text-gray-400",
              size === "xs" && "text-xs",
              size === "sm" && "text-sm",
              size === "md" && "text-sm",
              size === "lg" && "text-base",
              size === "xl" && "text-lg"
            )}
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

TextArea.displayName = "TextArea";
