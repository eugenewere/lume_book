import React from "react";
import { Button } from "../../../ui";
import { BookCreationStep } from "../StoryCreationFlow";
import { PricingTier } from "../../../../models/countryPricing.model";

interface PricingTierActionsProps {
  selectedPricingTier: PricingTier | null;
  onBack: () => void;
  onContinue: () => void;
}

export const PricingTierActions: React.FC<PricingTierActionsProps> = ({
  selectedPricingTier,
  onBack,
  onContinue,
}) => {
  return (
    <div className="flex flex-col sm:flex-row gap-3 justify-between pt-4">
      <Button
        variant="outline"
        size="md"
        onClick={onBack}
        className="order-2 sm:order-1"
      >
        Back
      </Button>

      <Button
        variant="solid"
        colorScheme="primary"
        size="md"
        onClick={onContinue}
        disabled={!selectedPricingTier}
        className="order-1 sm:order-2"
      >
        Continue
      </Button>
    </div>
  );
};
