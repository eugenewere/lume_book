import React, { forwardRef, SelectHTMLAttributes } from "react";
import { cn } from "../../../../utils/cn";
import { Size, InteractiveComponentProps, FormFieldProps } from "../../types";
import { ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size" | "disabled">,
    InteractiveComponentProps,
    FormFieldProps {
  size?: Size;
  variant?: "outline" | "filled" | "flushed" | "unstyled";
  options?: SelectOption[];
  placeholder?: string;
  isInvalid?: boolean;
}

const sizeClasses: Record<Size, string> = {
  xs: "h-6 pl-2 pr-7 text-xs",
  sm: "h-8 pl-3 pr-8 text-sm",
  md: "h-10 pl-4 pr-10 text-base",
  lg: "h-12 pl-5 pr-12 text-lg",
  xl: "h-14 pl-6 pr-14 text-xl",
  "2xl": "h-16 pl-8 pr-16 text-2xl",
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

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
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
      options = [],
      placeholder,
      isInvalid,
      disabled,
      "aria-label": ariaLabel,
      "aria-describedby": ariaDescribedBy,
      children,
      ...props
    },
    ref
  ) => {
    const hasError = Boolean(error) || isInvalid;
    const selectId = id || name || label?.toLowerCase().replace(/\s+/g, "-");

    const baseSelectClasses = cn(
      "w-full appearance-none transition-all duration-200",
      "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900",
      "disabled:cursor-not-allowed disabled:opacity-50",
      variant !== "unstyled" && "rounded-md",
      sizeClasses[size],
      variantClasses[variant],
      hasError &&
        variant !== "unstyled" &&
        "border-red-500 dark:border-red-400 focus:ring-red-500",
      className
    );

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={selectId}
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
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            name={name}
            className={baseSelectClasses}
            disabled={disabled}
            required={required}
            aria-invalid={hasError}
            aria-label={ariaLabel || label}
            aria-describedby={
              ariaDescribedBy ||
              (error
                ? `${selectId}-error`
                : helperText
                ? `${selectId}-helper`
                : undefined)
            }
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.length > 0
              ? options.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                  >
                    {option.label}
                  </option>
                ))
              : children}
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
            <ChevronDown className="h-4 w-4 text-gray-400" />
          </div>
        </div>
        {error && (
          <p
            id={`${selectId}-error`}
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
            id={`${selectId}-helper`}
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

Select.displayName = "Select";
