import React, { forwardRef, InputHTMLAttributes, useState } from "react";
import { cn } from "../../../../utils/cn";
import { Size, InteractiveComponentProps, FormFieldProps } from "../../types";
import { Eye, EyeOff, AlertCircle } from "lucide-react";

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "disabled">,
    InteractiveComponentProps,
    FormFieldProps {
  size?: Size;
  variant?: "outline" | "filled" | "flushed" | "unstyled";
  isInvalid?: boolean;
  isReadOnly?: boolean;
  leftElement?: React.ReactNode;
  rightElement?: React.ReactNode;
  leftAddon?: React.ReactNode;
  rightAddon?: React.ReactNode;
}

const sizeClasses: Record<Size, string> = {
  xs: "h-6 px-2 text-xs",
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-base",
  lg: "h-12 px-5 text-lg",
  xl: "h-14 px-6 text-xl",
  "2xl": "h-16 px-8 text-2xl",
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

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      size = "md",
      variant = "outline",
      type = "text",
      label,
      error,
      helperText,
      required,
      name,
      id,
      isInvalid,
      isReadOnly,
      disabled,
      leftElement,
      rightElement,
      leftAddon,
      rightAddon,
      "aria-label": ariaLabel,
      "aria-describedby": ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === "password";
    const inputType = isPassword && showPassword ? "text" : type;
    const hasError = Boolean(error) || isInvalid;
    const inputId = id || name || label?.toLowerCase().replace(/\s+/g, "-");

    const baseInputClasses = cn(
      "w-full transition-all duration-200 placeholder:text-gray-400 dark:placeholder:text-gray-500",
      "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900",
      "disabled:cursor-not-allowed disabled:opacity-50",
      variant !== "unstyled" && "rounded-md",
      variant !== "flushed" && sizeClasses[size],
      variantClasses[variant],
      hasError &&
        variant !== "unstyled" &&
        "border-red-500 dark:border-red-400 focus:ring-red-500",
      isReadOnly && "cursor-default",
      (leftElement || rightElement) && "relative",
      className
    );

    const inputElement = (
      <input
        ref={ref}
        id={inputId}
        name={name}
        type={inputType}
        className={baseInputClasses}
        disabled={disabled}
        readOnly={isReadOnly}
        required={required}
        aria-invalid={hasError}
        aria-label={ariaLabel || label}
        aria-describedby={
          ariaDescribedBy ||
          (error
            ? `${inputId}-error`
            : helperText
            ? `${inputId}-helper`
            : undefined)
        }
        {...props}
      />
    );

    const passwordToggle = isPassword && (
      <button
        type="button"
        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        onClick={() => setShowPassword(!showPassword)}
        tabIndex={-1}
        aria-label={showPassword ? "Hide password" : "Show password"}
      >
        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    );

    const inputWithElements =
      leftElement || rightElement || isPassword ? (
        <div className="relative">
          {leftElement && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400">
              {leftElement}
            </div>
          )}
          <div
            className={cn(
              leftElement && "pl-10",
              (rightElement || isPassword) && "pr-10"
            )}
          >
            {inputElement}
          </div>
          {rightElement && !isPassword && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400">
              {rightElement}
            </div>
          )}
          {passwordToggle}
        </div>
      ) : (
        inputElement
      );

    const inputWithAddons =
      leftAddon || rightAddon ? (
        <div className="flex">
          {leftAddon && (
            <div
              className={cn(
                "flex items-center px-3 bg-gray-100 dark:bg-gray-700 border border-r-0 border-gray-300 dark:border-gray-600 rounded-l-md",
                hasError && "border-red-500 dark:border-red-400"
              )}
            >
              {leftAddon}
            </div>
          )}
          <div className="flex-1">{inputWithElements}</div>
          {rightAddon && (
            <div
              className={cn(
                "flex items-center px-3 bg-gray-100 dark:bg-gray-700 border border-l-0 border-gray-300 dark:border-gray-600 rounded-r-md",
                hasError && "border-red-500 dark:border-red-400"
              )}
            >
              {rightAddon}
            </div>
          )}
        </div>
      ) : (
        inputWithElements
      );

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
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
        {inputWithAddons}
        {error && (
          <p
            id={`${inputId}-error`}
            className={cn(
              "mt-1 flex items-center text-red-600 dark:text-red-400",
              size === "xs" && "text-xs",
              size === "sm" && "text-sm",
              size === "md" && "text-sm",
              size === "lg" && "text-base",
              size === "xl" && "text-lg"
            )}
          >
            <AlertCircle className="mr-1" size={14} />
            {error}
          </p>
        )}
        {helperText && !error && (
          <p
            id={`${inputId}-helper`}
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

Input.displayName = "Input";
