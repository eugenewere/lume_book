import React, { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Paragraph } from "../../../ui";
import { flowsActions } from "../../../../store/flows/flows.actions";
import { flowsSelectors } from "../../../../store/flows/flows.selectors";
import { appConfigSelectors } from "../../../../store/appConfig/appConfig.selectors";
import { BookCreationStep } from "../StoryCreationFlow";
import { PricingTier } from "../../../../models/countryPricing.model";
import { PricingTierHeader } from "./PricingTierHeader";
import { PricingTierCard } from "./PricingTierCard";
import { PricingTierActions } from "./PricingTierActions";

interface ChoosingPricingTierProps {
  handleStepNavigation: (step: BookCreationStep) => void;
}

export const ChoosingPricingTier: React.FC<ChoosingPricingTierProps> = ({
  handleStepNavigation,
}) => {
  const dispatch = useDispatch();
  const selectedPricingTier = useSelector(flowsSelectors.selectedPricingTier);
  const countryPricing = useSelector(appConfigSelectors.countryPricing);

  const handleTierSelect = useCallback(
    (pricingTier: PricingTier) => {
      if (pricingTier.enabled) {
        dispatch(flowsActions.setSelectedPricingTier(pricingTier));
      }
    },
    [dispatch]
  );

  const handleContinue = useCallback(() => {
    if (selectedPricingTier) {
      handleStepNavigation(BookCreationStep.CUSTOMIZE_STORY);
    }
  }, [selectedPricingTier, handleStepNavigation]);

  const handleBack = useCallback(() => {
    handleStepNavigation(BookCreationStep.STORY_PREVIEW);
  }, [handleStepNavigation]);

  if (!countryPricing?.pricingTiers?.length) {
    return (
      <div className="flex justify-center items-center p-8">
        <Paragraph variant="muted">No pricing options available</Paragraph>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <PricingTierHeader />

      {/* Tier Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto pt-8">
        {countryPricing.pricingTiers.map((tier) => (
          <PricingTierCard
            key={tier._id}
            tier={tier}
            isSelected={selectedPricingTier?._id === tier._id}
            currency={countryPricing.currency}
            onSelect={handleTierSelect}
          />
        ))}
      </div>

      <PricingTierActions
        selectedPricingTier={selectedPricingTier || null}
        onBack={handleBack}
        onContinue={handleContinue}
      />
    </div>
  );
};
