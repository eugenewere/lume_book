import React from "react";
import { Card, CardBody, H3, Paragraph, PriceTag, Badge } from "../../../ui";
import { PricingTier } from "../../../../models/countryPricing.model";
import { Download, Package, Check, Lock } from "lucide-react";
import { cn } from "../../../../utils/cn";

interface PricingTierCardProps {
  tier: PricingTier;
  isSelected: boolean;
  currency: string;
  onSelect: (tier: PricingTier) => void;
}

const getTierIcon = (type: string) => {
  return type === "printed" ? Package : Download;
};

const getTierFeatures = (type: string) => {
  if (type === "printed") {
    return [
      "Premium hardcover",
      "Free shipping",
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
  return type === "printed" ? "Most Popular" : null;
};

export const PricingTierCard: React.FC<PricingTierCardProps> = ({
  tier,
  isSelected,
  currency,
  onSelect,
}) => {
  const isDisabled = !tier.enabled;
  const IconComponent = getTierIcon(tier.type);
  const features = getTierFeatures(tier.type);
  const badge = getTierBadge(tier.type);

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
        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 z-10">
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

      <CardBody className="p-6 space-y-3">
        {/* Icon */}
        <div
          className={cn(
            "w-10 h-10 mx-auto rounded-full flex items-center justify-center",
            isSelected && !isDisabled
              ? "bg-blue-100 dark:bg-blue-900/30"
              : isDisabled
              ? "bg-gray-200 dark:bg-gray-700"
              : "bg-gray-100 dark:bg-gray-800"
          )}
        >
          {isDisabled ? (
            <Lock className="w-5 h-5 text-gray-400 dark:text-gray-500" />
          ) : (
            <IconComponent
              className={cn(
                "w-5 h-5",
                isSelected
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-400"
              )}
            />
          )}
        </div>

        {/* Title and Description */}
        <div className="text-center space-y-2">
          <H3 size="md" weight="semibold" variant="default">
            {tier.title}
          </H3>
          {!isDisabled && (
            <Paragraph size="sm" variant="muted" className="leading-relaxed">
              {tier.type === "printed"
                ? "Premium hardcover book delivered to your door"
                : "Instant download, perfect for immediate reading"}
            </Paragraph>
          )}
          {isDisabled && (
            <Paragraph size="sm" variant="muted" className="leading-relaxed">
              This option will be available soon
            </Paragraph>
          )}
        </div>

        {/* Price or Coming Soon */}
        <div className="text-center">
          {!isDisabled ? (
            <PriceTag
              amount={tier.price}
              currency={currency}
              size="lg"
              variant={isSelected ? "primary" : "default"}
            />
          ) : (
            <Badge
              variant="outline"
              colorScheme="warning"
              size="md"
              className="px-4 py-2 font-bold"
            >
              Coming Soon
            </Badge>
          )}
        </div>

        {/* Features */}
        {!isDisabled && (
          <div className="space-y-2">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 text-left">
                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                <Paragraph
                  size="sm"
                  variant="muted"
                  className="leading-relaxed"
                >
                  {feature}
                </Paragraph>
              </div>
            ))}
          </div>
        )}

        {/* Selection Indicator */}
        {isSelected && !isDisabled && (
          <div className="flex items-center justify-center gap-2 pt-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full" />
            <Paragraph
              size="sm"
              variant="default"
              className="font-medium text-blue-600 dark:text-blue-400"
            >
              Selected
            </Paragraph>
          </div>
        )}
      </CardBody>
    </Card>
  );
};
