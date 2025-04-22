import { forwardRef, InputHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export interface RangeInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  showValue?: boolean;
  valueLabel?: string;
  required?: boolean;
}

export const RangeInput = forwardRef<HTMLInputElement, RangeInputProps>(
  (
    {
      className,
      label,
      error,
      helperText,
      id,
      min = 1,
      max = 100,
      showValue = true,
      valueLabel = "",
      value,
      required,
      ...props
    },
    ref
  ) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="w-full">
        <div className="flex justify-between items-center">
          {label && (
            <label
              htmlFor={inputId}
              className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              {label}
              {required && <span className="text-red-500 ml-1">*</span>}
            </label>
          )}
          {showValue && (
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {value}
              {valueLabel}
            </span>
          )}
        </div>
        <input
          id={inputId}
          ref={ref}
          type="range"
          min={min}
          max={max}
          value={value}
          required={required}
          className={cn(
            "w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700",
            "accent-primary-500",
            error && "accent-red-500",
            className
          )}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={
            error
              ? `${inputId}-error`
              : helperText
              ? `${inputId}-helper`
              : undefined
          }
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="mt-1 text-sm text-red-500">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p
            id={`${inputId}-helper`}
            className="mt-1 text-sm text-gray-500 dark:text-gray-400"
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);
