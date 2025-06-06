import { FC, useCallback } from "react";
import { cn } from "../../../utils/cn";
import { PricingTier as PricingTierType } from "../../../models/countryPricing.model";
import { PricingTierType as TierType } from "../../../types/index.type";
import {
  Card,
  CardBody,
  Button,
  Badge,
  H3,
  H4,
  Paragraph,
  PriceTag,
} from "../../ui";
import { Check, Download, Truck, Sparkles, Zap, Shield } from "lucide-react";

// Helper function to get features by tier type with enhanced descriptions
const getTierFeatures = (type: TierType) => {
  if (type === "printed") {
    return [
      {
        icon: Truck,
        text: "Premium hardcover book with vibrant colors",
        highlight: false,
      },
      {
        icon: Shield,
        text: "Durable, child-safe materials",
        highlight: false,
      },
      {
        icon: Sparkles,
        text: "Free worldwide shipping",
        highlight: true,
      },
      {
        icon: Download,
        text: "Digital copy included for instant access",
        highlight: true,
      },
    ];
  } else if (type === "digital") {
    return [
      {
        icon: Zap,
        text: "Instant download after generation",
        highlight: true,
      },
      {
        icon: Download,
        text: "High-resolution PDF format (300 DPI)",
        highlight: false,
      },
      {
        icon: Shield,
        text: "Compatible with all devices",
        highlight: false,
      },
      {
        icon: Sparkles,
        text: "Unlimited downloads & prints",
        highlight: true,
      },
    ];
  }
  return [];
};

// Helper function to get tier styling
const getTierStyling = (type: TierType) => {
  if (type === "printed") {
    return {
      gradientFrom: "from-amber-500/20",
      gradientTo: "to-orange-500/20",
      borderColor: "border-amber-500/30",
      hoverBorderColor: "hover:border-amber-400/50",
      accentColor: "text-amber-400",
      badgeColor: "secondary" as const,
      buttonColor: "secondary" as const,
    };
  }
  return {
    gradientFrom: "from-blue-500/20",
    gradientTo: "to-purple-500/20",
    borderColor: "border-blue-500/30",
    hoverBorderColor: "hover:border-blue-400/50",
    accentColor: "text-blue-400",
    badgeColor: "primary" as const,
    buttonColor: "primary" as const,
  };
};

interface PricingTierProps {
  tier: PricingTierType;
  onClick: (tier: PricingTierType) => void;
  currency: string;
}

export const PricingTier: FC<PricingTierProps> = ({
  tier,
  onClick,
  currency,
}) => {
  const features = getTierFeatures(tier.type as TierType);
  const styling = getTierStyling(tier.type as TierType);
  const isDisabled = tier.enabled === false;
  const isPrinted = tier.type === "printed";

  const handleClick = useCallback(() => {
    if (isDisabled) return;
    onClick(tier);
  }, [onClick, isDisabled, tier]);

  return (
    <Card
      variant="filled"
      className={cn(
        "relative overflow-hidden h-full group cursor-pointer transition-all duration-500 transform",
        "bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-xl",
        isDisabled
          ? "border-gray-800/50 opacity-70"
          : cn(
              "border-gray-800/30",
              styling.hoverBorderColor,
              "hover:scale-[1.02] hover:shadow-2xl"
            ),
        !isDisabled && isPrinted && "ring-2 ring-amber-500/20",
        !isDisabled && !isPrinted && "hover:ring-2 hover:ring-blue-500/20"
      )}
    >
      <CardBody className="p-8 sm:p-10 flex flex-col h-full relative">
        {/* Enhanced gradient overlay */}
        <div
          className={cn(
            "absolute inset-0 opacity-30 transition-opacity duration-500",
            `bg-gradient-to-br ${styling.gradientFrom} ${styling.gradientTo}`,
            !isDisabled && "group-hover:opacity-40"
          )}
        />

        {/* Animated background particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className={cn(
              "absolute top-1/4 right-1/4 w-32 h-32 rounded-full blur-2xl opacity-20 animate-pulse",
              isPrinted ? "bg-amber-400/30" : "bg-blue-400/30"
            )}
          />
          <div
            className={cn(
              "absolute bottom-1/3 left-1/4 w-24 h-24 rounded-full blur-xl opacity-15 animate-pulse delay-1000",
              isPrinted ? "bg-orange-400/30" : "bg-purple-400/30"
            )}
          />
        </div>

        {/* Badges */}
        <div className="absolute top-6 right-6 z-10">
          {isDisabled && (
            <Badge
              variant="outline"
              colorScheme="neutral"
              size="sm"
              className="bg-gray-900/80 backdrop-blur-sm"
            >
              COMING SOON
            </Badge>
          )}

          {isPrinted && !isDisabled && (
            <Badge
              variant="solid"
              colorScheme={styling.badgeColor}
              size="sm"
              className="bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg animate-pulse"
            >
              ⭐ MOST POPULAR
            </Badge>
          )}
        </div>

        {/* Enhanced title section */}
        <div className="relative z-10 mb-8">
          <div className="flex items-center gap-3 mb-4">
            {isPrinted ? (
              <Truck className={cn("w-8 h-8", styling.accentColor)} />
            ) : (
              <Download className={cn("w-8 h-8", styling.accentColor)} />
            )}
            <H3
              size="xl"
              weight="bold"
              variant="default"
              className="text-white"
            >
              {tier.title}
            </H3>
          </div>

          {/* Enhanced price display */}
          <div className="flex items-baseline mb-6 gap-3">
            <PriceTag
              amount={tier.price}
              currency={currency}
              size="2xl"
              variant="default"
              className="text-white"
              label={isPrinted ? "per book" : "per download"}
            />
            <div className="flex flex-col min-w-0 flex-1">
              {isPrinted && (
                <span className="text-green-400 text-xs font-medium">
                  + Free shipping
                </span>
              )}
            </div>
          </div>

          {/* Value proposition */}
          <Paragraph size="sm" variant="muted" className="leading-relaxed">
            {isPrinted
              ? "A beautiful keepsake that will be treasured for years to come."
              : "Get your personalized book instantly and start reading right away."}
          </Paragraph>
        </div>

        {/* Enhanced feature list */}
        <div className="relative z-10 mb-8 flex-grow">
          <H4
            weight="semibold"
            variant="default"
            className="mb-4 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-yellow-400" />
            What's Included:
          </H4>
          <ul className="space-y-4">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <li
                  key={index}
                  className="flex items-start text-gray-300 group/item"
                >
                  <div
                    className={cn(
                      "flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mr-3 mt-0.5 transition-all duration-300",
                      feature.highlight
                        ? cn(
                            "bg-gradient-to-r",
                            isPrinted
                              ? "from-amber-500 to-orange-500"
                              : "from-blue-500 to-purple-500"
                          )
                        : "bg-gray-700"
                    )}
                  >
                    <IconComponent className="w-3 h-3 text-white" />
                  </div>
                  <span
                    className={cn(
                      "leading-tight transition-colors duration-300",
                      feature.highlight && "text-white font-medium",
                      "group-hover/item:text-white"
                    )}
                  >
                    {feature.text}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Enhanced CTA button */}
        <div className="relative z-10">
          <Button
            onClick={handleClick}
            variant="solid"
            colorScheme={styling.buttonColor}
            fullWidth
            size="lg"
            disabled={isDisabled}
            aria-label={`Select ${tier.title}`}
            className={cn(
              "relative overflow-hidden uppercase tracking-wider font-bold text-lg py-4",
              "transform transition-all duration-300",
              !isDisabled && "hover:scale-[1.02] active:scale-[0.98]",
              isPrinted
                ? "bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 shadow-amber-500/25"
                : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-blue-500/25",
              !isDisabled && "shadow-lg hover:shadow-xl"
            )}
          >
            <span className="relative z-10">
              {isPrinted ? "ORDER PRINTED BOOK" : "GET DIGITAL BOOK"}
            </span>

            {/* Button glow effect */}
            {!isDisabled && (
              <div
                className={cn(
                  "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                  "bg-gradient-to-r",
                  isPrinted
                    ? "from-amber-400/20 to-orange-400/20"
                    : "from-blue-400/20 to-purple-400/20"
                )}
              />
            )}
          </Button>

          {/* Additional info */}
          <Paragraph size="xs" variant="muted" align="center" className="mt-3">
            {isPrinted
              ? "Estimated delivery: 5-7 business days"
              : "Available immediately after creation"}
          </Paragraph>
        </div>
      </CardBody>
    </Card>
  );
};
