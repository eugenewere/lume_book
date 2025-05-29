import { FC, useCallback } from "react";
import { cn } from "../../../utils/cn";
import { PricingTier as PricingTierType } from "../../../models/pricingTier.model";
import { PricingTierType as TierType } from "../../../types/index.type";
import { Card, CardBody, Button, Badge } from "../../ui";
import { Check } from "lucide-react";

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
}

export const PricingTier: FC<PricingTierProps> = ({ tier, onClick }) => {
  const features = getTierFeatures(tier.type as TierType);
  const isDisabled = tier.enabled === false;
  const isPrinted = tier.type === "printed";

  const handleClick = useCallback(() => {
    if (isDisabled) return;

    onClick(tier.type);
  }, [onClick, isDisabled, tier]);

  return (
    <Card
      variant="filled"
      className={cn(
        "relative overflow-hidden bg-black/30 backdrop-blur-md h-full",
        isDisabled
          ? "border-gray-800/50 opacity-80"
          : "border-gray-800/30 hover:border-gray-700/50"
      )}
    >
      <CardBody className="p-8 sm:p-10 flex flex-col h-full">
        {/* Glass morphism effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-20 pointer-events-none" />
        <div className="absolute inset-0 backdrop-blur-[2px] pointer-events-none" />

        {/* Coming Soon tag */}
        {isDisabled && (
          <div className="absolute top-4 right-4">
            <Badge variant="solid" colorScheme="primary" size="sm">
              COMING SOON
            </Badge>
          </div>
        )}

        {/* Best Value tag for printed version */}
        {isPrinted && !isDisabled && (
          <div className="absolute top-4 right-4">
            <Badge variant="solid" colorScheme="secondary" size="sm">
              BEST VALUE
            </Badge>
          </div>
        )}

        <h3 className="text-3xl font-bold text-white mb-4 relative">
          {tier.title}
        </h3>
        <div className="flex items-baseline mb-6 relative">
          <span className="text-5xl md:text-6xl font-extrabold text-white tracking-tight">
            ${tier.price}
          </span>
          <span className="ml-2 text-gray-400 text-sm">
            {isPrinted ? "per book" : "per download"}
          </span>
        </div>

        {/* Feature list */}
        <ul className="space-y-4 mb-8 relative">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start text-gray-300">
              <Check className="w-5 h-5 text-primary-500 mr-3 flex-shrink-0 mt-0.5" />
              <span className="leading-tight">{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto relative">
          <Button
            onClick={handleClick}
            variant="solid"
            colorScheme={isPrinted ? "secondary" : "primary"}
            fullWidth
            size="lg"
            disabled={isDisabled}
            aria-label={`Select ${tier.title}`}
            className="uppercase tracking-wider"
          >
            {isPrinted ? "ORDER PRINTED BOOK" : "GET DIGITAL BOOK"}
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};
