import React from "react";
import { Card, CardBody, H3, Paragraph, PriceTag, Badge } from "../../../ui";
import { PricingTier } from "../../../../models/countryPricing.model";
import { Download, Package, Check, Lock } from "lucide-react";
import { cn } from "../../../../utils/cn";

interface PricingTierCardProps {
  tier: PricingTier;
  isSelected: boolean;
  currency: string;
  requiresPickup?: boolean;
  supportsPickup?: boolean;
  onSelect: (tier: PricingTier) => void;
}

const getTierIcon = (type: string) => {
  return type === "printed" ? Package : Download;
};

const getTierFeatures = (type: string) => {
  if (type === "printed") {
    return [
      "Premium hardcover",
      "5-7 business days delivery",
      "Digital copy included",
      "Vibrant colors",
    ];
  }
  return [
    "Instant download",
    "High-resolution PDF",
    "Works on all devices",
    "Unlimited prints",
  ];
};

const getTierBadge = (type: string) => {
  return type === "printed" ? "Most Popular" : "Best Value";
};

export const PricingTierCard: React.FC<PricingTierCardProps> = ({
  tier,
  isSelected,
  currency,
  requiresPickup,
  supportsPickup,
  onSelect,
}) => {
  const isPrinted = tier.type === "printed";
  const isDisabled = !tier.enabled && !isPrinted;
  const IconComponent = getTierIcon(tier.type);
  const features = getTierFeatures(tier.type);
  const badge = getTierBadge(tier.type);

  // Determine which price to show based on delivery method
  const displayPrice = (() => {
    if (!isPrinted) return tier.price; // Digital books use standard price
    if (!supportsPickup) return tier.price; // No pickup option, use standard price
    if (requiresPickup && tier.pickupPrice) return tier.pickupPrice; // Use pickup price if available
    return tier.price; // Fallback to standard price (home delivery)
  })();

  return (
    <Card
      variant="outline"
      className={cn(
        "relative transition-all duration-200",
        isDisabled
          ? "opacity-60 cursor-not-allowed"
          : "cursor-pointer hover:shadow-md",
        isSelected && !isDisabled
          ? "ring-2 ring-blue-500 border-blue-200 bg-blue-50/50 dark:bg-blue-950/20 dark:border-blue-800"
          : !isDisabled && "hover:border-gray-300 dark:hover:border-gray-600"
      )}
      onClick={() => !isDisabled && onSelect(tier)}
    >
      {/* Badge - Only for enabled tiers */}
      {badge && !isDisabled && (
        <div className="absolute top-2 right-2 z-10">
          <Badge
            variant="solid"
            colorScheme="secondary"
            size="sm"
            className="shadow-sm"
          >
            {badge}
          </Badge>
        </div>
      )}

      <CardBody className="p-3 md:p-4 text-center space-y-3 md:space-y-4">
        {/* Icon */}
        <div className="flex justify-center">
          <div
            className={cn(
              "w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center",
              isSelected && !isDisabled
                ? "bg-blue-100 dark:bg-blue-900"
                : "bg-gray-100 dark:bg-gray-800",
              isDisabled && "opacity-50"
            )}
          >
            <IconComponent
              className={cn(
                "w-5 h-5 md:w-6 md:h-6",
                isSelected && !isDisabled
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-400"
              )}
            />
          </div>
        </div>

        {/* Title and Description */}
        <div className="text-center space-y-1 md:space-y-2">
          <H3 size="md" weight="semibold" variant="default">
            {tier.title}
          </H3>
          {!isDisabled && (
            <Paragraph
              size="sm"
              variant="muted"
              className="leading-tight md:leading-relaxed hidden md:block"
            >
              {tier.type === "printed"
                ? "Premium hardcover book delivered to your door"
                : "Instant download, perfect for immediate reading"}
            </Paragraph>
          )}
          {/* Mobile-optimized shorter description */}
          {!isDisabled && (
            <Paragraph
              size="xs"
              variant="muted"
              className="leading-tight block md:hidden"
            >
              {tier.type === "printed"
                ? "Hardcover delivery"
                : "Instant download"}
            </Paragraph>
          )}
          {isDisabled && (
            <Paragraph
              size="sm"
              variant="muted"
              className="leading-tight md:leading-relaxed"
            >
              This option will be available soon
            </Paragraph>
          )}
        </div>

        {/* Price or Coming Soon */}
        <div className="text-center">
          {!isDisabled ? (
            <PriceTag
              amount={displayPrice}
              currency={currency}
              size="md"
              variant={isSelected ? "primary" : "default"}
              label={tier.type === "printed" ? "starting from" : "per download"}
            />
          ) : (
            <Badge
              variant="outline"
              colorScheme="warning"
              size="sm"
              className="px-3 py-1 font-bold"
            >
              Coming Soon
            </Badge>
          )}
        </div>

        {/* Features - Condensed for mobile */}
        {!isDisabled && (
          <div className="space-y-1 md:space-y-2 pt-2 md:pt-3 border-t border-gray-200 dark:border-gray-700">
            {features.slice(0, 2).map((feature, index) => (
              <div
                key={index}
                className="flex items-center text-left text-xs md:text-sm"
              >
                <Check className="w-3 h-3 md:w-4 md:h-4 text-green-500 mr-2 flex-shrink-0" />
                <span className="text-gray-700 dark:text-gray-300 leading-tight">
                  {feature}
                </span>
              </div>
            ))}
            {/* Show remaining features on desktop only */}
            <div className="hidden md:block space-y-1 md:space-y-2">
              {features.slice(2).map((feature, index) => (
                <div
                  key={index + 2}
                  className="flex items-center text-left text-xs md:text-sm"
                >
                  <Check className="w-3 h-3 md:w-4 md:h-4 text-green-500 mr-2 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300 leading-tight">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Selection Indicator */}
        {isSelected && !isDisabled && (
          <div className="flex justify-center">
            <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
              <Check className="w-3 h-3 text-white" />
            </div>
          </div>
        )}
      </CardBody>
    </Card>
  );
};
