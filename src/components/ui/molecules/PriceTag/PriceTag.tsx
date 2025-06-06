import { FC } from "react";
import { cn } from "../../../../utils/cn";
import { formatPrice } from "../../../../utils/common.utils";
import { Text } from "../../atoms/Text/Text";

export interface PriceTagProps {
  /** The price amount as a number or string */
  amount: number | string;
  /** The currency code (e.g., 'USD', 'EUR', 'GBP') */
  currency: string;
  /** Size variant for the price display */
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
  /** Color scheme for the price display */
  variant?: "default" | "primary" | "secondary" | "accent";
  /** Additional CSS classes */
  className?: string;
  /** Optional label to display after the price */
  label?: string;
  /** Whether to show the label below the price */
  stackLabel?: boolean;
}

const sizeClasses = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl md:text-3xl",
};

const variantClasses = {
  default: "text-gray-900 dark:text-white",
  primary: "text-blue-600 dark:text-blue-400",
  secondary: "text-amber-600 dark:text-amber-400",
  accent: "text-purple-600 dark:text-purple-400",
};

export const PriceTag: FC<PriceTagProps> = ({
  amount,
  currency,
  size = "md",
  variant = "default",
  className,
  label,
  stackLabel = false,
}) => {
  const numericAmount =
    typeof amount === "string" ? parseFloat(amount) : amount;
  const formattedPrice = formatPrice(numericAmount, currency);

  if (stackLabel && label) {
    return (
      <div className={cn("flex flex-col gap-1", className)}>
        <span
          className={cn(
            "font-bold tracking-tight",
            sizeClasses[size],
            variantClasses[variant]
          )}
        >
          {formattedPrice}
        </span>
        <Text size="sm" variant="muted">
          {label}
        </Text>
      </div>
    );
  }

  return (
    <div className={cn("flex items-baseline gap-2", className)}>
      <span
        className={cn(
          "font-bold tracking-tight flex-shrink-0",
          sizeClasses[size],
          variantClasses[variant]
        )}
      >
        {formattedPrice}
      </span>
      {label && (
        <Text size="sm" variant="muted" className="min-w-0">
          {label}
        </Text>
      )}
    </div>
  );
};
