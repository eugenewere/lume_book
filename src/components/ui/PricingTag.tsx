import { FC } from "react";
import { cn } from "../../utils/cn";
import { formatPrice } from "../../utils/common.utils";

export interface PricingTagProps {
  price: number | string;
  currency: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const PricingTag: FC<PricingTagProps> = ({
  price,
  currency,
  className,
  size = "md",
}) => {
  const numericPrice = typeof price === "string" ? parseFloat(price) : price;
  console.log(numericPrice);

  const formattedPrice = formatPrice(numericPrice, currency);

  const sizeClasses = {
    sm: "text-2xl",
    md: "text-3xl",
    lg: "text-5xl md:text-6xl",
  };

  return (
    <span
      className={cn(
        sizeClasses[size],
        "font-extrabold tracking-tight",
        className
      )}
    >
      {formattedPrice}
    </span>
  );
};
