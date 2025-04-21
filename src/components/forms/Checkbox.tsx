import { forwardRef, InputHTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: ReactNode;
  error?: string;
  helperText?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, error, helperText, id, ...props }, ref) => {
    // Generate an ID based on provided ID or a unique one if label is complex
    const checkboxId =
      id ||
      (typeof label === "string"
        ? label.toLowerCase().replace(/\s+/g, "-")
        : `checkbox-${Math.random().toString(36).substring(2, 9)}`);

    return (
      <div className="flex items-start">
        <div className="flex items-center h-5">
          <input
            id={checkboxId}
            type="checkbox"
            ref={ref}
            className={cn(
              "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-800 dark:ring-offset-gray-800",
              error && "border-red-500 focus:ring-red-500",
              className
            )}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={
              error
                ? `${checkboxId}-error`
                : helperText
                ? `${checkboxId}-helper`
                : undefined
            }
            {...props}
          />
        </div>
        <div className="ml-3 text-sm">
          <label
            htmlFor={checkboxId}
            className="font-medium text-gray-700 dark:text-gray-300"
          >
            {label}
          </label>
          {helperText && !error && (
            <p
              id={`${checkboxId}-helper`}
              className="text-gray-500 dark:text-gray-400"
            >
              {helperText}
            </p>
          )}
          {error && (
            <p id={`${checkboxId}-error`} className="text-red-500">
              {error}
            </p>
          )}
        </div>
      </div>
    );
  }
);
