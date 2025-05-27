import { FC, useCallback } from "react";
import { cn } from "../../../utils/cn";
import { PricingTier as PricingTierType } from "../../../models/countryPricing.model";
import { PricingTierType as TierType } from "../../../types/index.type";
import { PricingTag } from "../../ui/PricingTag";

// Helper function to get features by tier type
const getTierFeatures = (type: TierType) => {
  if (type === "printed") {
    return [
      "Beautifully printed physical book",
      "Premium paper quality",
      "Free shipping worldwide",
      "Digital copy included",
    ];
  } else if (type === "digital") {
    return [
      "Instant download after generation",
      "High-resolution PDF format",
      "Readable on any device",
      "Unlimited digital access",
    ];
  }
  return [];
};

interface PricingTierProps {
  tier: PricingTierType;
  onClick: (type: TierType) => void;
  currency: string;
}

export const PricingTier: FC<PricingTierProps> = ({
  tier,
  onClick,
  currency,
}) => {
  const features = getTierFeatures(tier.type as TierType);
  const isDisabled = tier.enabled === false;
  const isPrinted = tier.type === "printed";

  const handleClick = useCallback(() => {
    if (isDisabled) return;

    onClick(tier.type);
  }, [onClick, isDisabled, tier]);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border bg-black/30 backdrop-blur-md p-8 sm:p-10",
        "transition-all duration-300",
        "flex flex-col h-full",
        isDisabled
          ? "border-gray-800/50 opacity-80"
          : "border-gray-800/30 hover:border-gray-700/50"
      )}
    >
      {/* Glass morphism effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-20 pointer-events-none" />
      <div className="absolute inset-0 backdrop-blur-[2px] pointer-events-none" />

      {/* Coming Soon tag */}
      {isDisabled && (
        <div className="absolute top-4 right-4 bg-primary-500/80 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          Coming Soon
        </div>
      )}

      {/* Best Value tag for printed version */}
      {isPrinted && !isDisabled && (
        <div className="absolute top-4 right-4 bg-secondary-500/80 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          Best Value
        </div>
      )}

      <h3 className="text-3xl font-bold text-white mb-4 relative">
        {tier.title}
      </h3>
      <div className="flex items-baseline mb-6 relative">
        <PricingTag
          price={tier.price}
          currency={currency}
          size="lg"
          className="text-white"
        />
        <span className="ml-2 text-gray-400 text-sm">
          {isPrinted ? "per book" : "per download"}
        </span>
      </div>

      {/* Feature list */}
      <ul className="space-y-4 mb-8 relative">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start text-gray-300">
            <svg
              className="w-5 h-5 text-primary-500 mr-3 flex-shrink-0 mt-0.5"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              ></path>
            </svg>
            <span className="leading-tight">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto relative">
        <button
          onClick={handleClick}
          className={cn(
            "w-full py-3 px-6 rounded-lg font-semibold text-base uppercase tracking-wider",
            "transition-all duration-300 border",
            isDisabled
              ? "bg-gray-800/40 text-gray-500 cursor-not-allowed border-gray-800/50"
              : isPrinted
              ? "bg-secondary-600/70 hover:bg-secondary-600/90 text-white border-secondary-700/50"
              : "bg-primary-600/70 hover:bg-primary-600/90 text-white border-primary-700/50"
          )}
          disabled={isDisabled}
          aria-label={`Select ${tier.title}`}
        >
          {isPrinted ? "ORDER PRINTED BOOK" : "GET DIGITAL BOOK"}
        </button>
      </div>
    </div>
  );
};
