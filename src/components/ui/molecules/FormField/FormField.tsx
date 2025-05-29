import React, { forwardRef } from "react";
import { cn } from "../../../../utils/cn";
import { Input, InputProps } from "../../atoms/Input";
import { BaseComponentProps } from "../../types";

export interface FormFieldProps extends InputProps, BaseComponentProps {
  children?: React.ReactNode;
}

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  ({ children, ...props }, ref) => {
    // If children are provided, render them instead of Input
    if (children) {
      const { label, error, helperText, required, className, ...childProps } =
        props;

      return (
        <div className={cn("w-full", className)}>
          {label && (
            <label
              className={cn(
                "mb-2 block font-medium text-gray-700 dark:text-gray-300",
                props.size === "xs" && "text-xs",
                props.size === "sm" && "text-sm",
                props.size === "md" && "text-base",
                props.size === "lg" && "text-lg",
                props.size === "xl" && "text-xl"
              )}
            >
              {label}
              {required && <span className="ml-1 text-red-500">*</span>}
            </label>
          )}
          {children}
          {error && (
            <p
              className={cn(
                "mt-1 text-red-600 dark:text-red-400",
                props.size === "xs" && "text-xs",
                props.size === "sm" && "text-sm",
                props.size === "md" && "text-sm",
                props.size === "lg" && "text-base",
                props.size === "xl" && "text-lg"
              )}
            >
              {error}
            </p>
          )}
          {helperText && !error && (
            <p
              className={cn(
                "mt-1 text-gray-500 dark:text-gray-400",
                props.size === "xs" && "text-xs",
                props.size === "sm" && "text-sm",
                props.size === "md" && "text-sm",
                props.size === "lg" && "text-base",
                props.size === "xl" && "text-lg"
              )}
            >
              {helperText}
            </p>
          )}
        </div>
      );
    }

    // Default to Input component
    return <Input ref={ref} {...props} />;
  }
);

FormField.displayName = "FormField";
