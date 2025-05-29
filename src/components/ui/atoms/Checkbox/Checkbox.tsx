import React, { forwardRef, InputHTMLAttributes } from "react";
import { cn } from "../../../../utils/cn";
import { Size, InteractiveComponentProps } from "../../types";
import { Check } from "lucide-react";

export interface CheckboxProps
  extends Omit<
      InputHTMLAttributes<HTMLInputElement>,
      "type" | "size" | "disabled"
    >,
    InteractiveComponentProps {
  size?: Extract<Size, "sm" | "md" | "lg">;
  label?: React.ReactNode;
  error?: string;
  helperText?: string;
  isIndeterminate?: boolean;
  colorScheme?: "primary" | "secondary" | "success" | "warning" | "danger";
}

const sizeClasses = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
};

const labelSizeClasses = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
};

const colorClasses = {
  primary: "border-gray-300 text-primary-600 focus:ring-primary-500",
  secondary: "border-gray-300 text-secondary-600 focus:ring-secondary-500",
  success: "border-gray-300 text-green-600 focus:ring-green-500",
  warning: "border-gray-300 text-yellow-600 focus:ring-yellow-500",
  danger: "border-gray-300 text-red-600 focus:ring-red-500",
};

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      className,
      size = "md",
      label,
      error,
      helperText,
      disabled,
      isIndeterminate,
      colorScheme = "primary",
      id,
      name,
      ...props
    },
    ref
  ) => {
    const checkboxId =
      id || name || label?.toString().toLowerCase().replace(/\s+/g, "-");

    React.useEffect(() => {
      if (
        ref &&
        "current" in ref &&
        ref.current &&
        isIndeterminate !== undefined
      ) {
        ref.current.indeterminate = isIndeterminate;
      }
    }, [isIndeterminate, ref]);

    const checkboxClasses = cn(
      "rounded border bg-white dark:bg-gray-800 transition-all duration-200",
      "focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-900",
      "disabled:cursor-not-allowed disabled:opacity-50",
      sizeClasses[size],
      colorClasses[colorScheme],
      error && "border-red-500 dark:border-red-400 focus:ring-red-500",
      className
    );

    const checkbox = (
      <input
        ref={ref}
        type="checkbox"
        id={checkboxId}
        name={name}
        className={checkboxClasses}
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={
          error
            ? `${checkboxId}-error`
            : helperText
            ? `${checkboxId}-helper`
            : undefined
        }
        {...props}
      />
    );

    if (!label && !error && !helperText) {
      return checkbox;
    }

    return (
      <div className="relative">
        <div className="flex items-start">
          <div className="flex items-center h-5">{checkbox}</div>
          {label && (
            <div className="ml-3">
              <label
                htmlFor={checkboxId}
                className={cn(
                  "font-medium text-gray-700 dark:text-gray-300 cursor-pointer",
                  labelSizeClasses[size],
                  disabled && "cursor-not-allowed opacity-50"
                )}
              >
                {label}
              </label>
              {helperText && !error && (
                <p
                  id={`${checkboxId}-helper`}
                  className="mt-1 text-sm text-gray-500 dark:text-gray-400"
                >
                  {helperText}
                </p>
              )}
            </div>
          )}
        </div>
        {error && (
          <p
            id={`${checkboxId}-error`}
            className="mt-1 text-sm text-red-600 dark:text-red-400"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";
