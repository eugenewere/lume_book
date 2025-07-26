import React, { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Home } from "lucide-react";
import { Paragraph } from "../../../ui";
import { flowsActions } from "../../../../store/flows/flows.actions";
import { flowsSelectors } from "../../../../store/flows/flows.selectors";
import { appConfigSelectors } from "../../../../store/appConfig/appConfig.selectors";
import { BookCreationStep } from "../StoryCreationFlow";
import { PricingTier } from "../../../../models/countryPricing.model";
import { PricingTierHeader } from "./PricingTierHeader";
import { PricingTierCard } from "./PricingTierCard";
import { PricingTierActions } from "./PricingTierActions";
import { DeliveryOptions } from "./DeliveryOptions";

interface ChoosingPricingTierProps {
  handleStepNavigation: (step: BookCreationStep) => void;
}

export const ChoosingPricingTier: React.FC<ChoosingPricingTierProps> = ({
  handleStepNavigation,
}) => {
  const dispatch = useDispatch();
  const selectedPricingTier = useSelector(flowsSelectors.selectedPricingTier);
  const requiresPickup = useSelector(flowsSelectors.requiresPickup);
  const countryPricing = useSelector(appConfigSelectors.countryPricing);

  const handleTierSelect = useCallback(
    (pricingTier: PricingTier) => {
      // Allow printed books regardless of backend enabled setting
      if (pricingTier.enabled || pricingTier.type === "printed") {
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

  const handleDeliveryOptionChange = useCallback((requiresPickup: boolean) => {
    dispatch(flowsActions.setRequiresPickup(requiresPickup));
  }, []);

  useEffect(() => {
    if (selectedPricingTier?.type === "printed") {
      // If country doesn't support pickup, force home delivery
      if (!countryPricing?.supportsPickup) {
        dispatch(flowsActions.setRequiresPickup(false));
      } else if (requiresPickup === undefined) {
        // Default to home delivery if no option selected yet
        dispatch(flowsActions.setRequiresPickup(false));
      }
    }
  }, [
    selectedPricingTier,
    requiresPickup,
    countryPricing?.supportsPickup,
    dispatch,
  ]);

  if (!countryPricing?.pricingTiers?.length) {
    return (
      <div className="flex justify-center items-center p-8">
        <Paragraph variant="muted">No pricing options available</Paragraph>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4 px-4">
      <PricingTierHeader />

      {/* Tier Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 max-w-2xl mx-auto pt-4 md:pt-8">
        {countryPricing.pricingTiers.map((tier) => (
          <PricingTierCard
            key={tier._id}
            tier={tier}
            isSelected={selectedPricingTier?._id === tier._id}
            currency={countryPricing.currency}
            requiresPickup={requiresPickup}
            supportsPickup={countryPricing.supportsPickup}
            onSelect={handleTierSelect}
          />
        ))}
      </div>

      {/* Delivery Options - Show only for printed books when pickup is supported */}
      {selectedPricingTier?.type === "printed" &&
        countryPricing?.supportsPickup && (
          <DeliveryOptions
            requiresPickup={requiresPickup}
            onDeliveryOptionChange={handleDeliveryOptionChange}
            selectedTier={selectedPricingTier}
            currency={countryPricing.currencySymbol}
          />
        )}

      {/* Show delivery info for countries without pickup support */}
      {selectedPricingTier?.type === "printed" &&
        !countryPricing?.supportsPickup && (
          <div className="max-w-lg mx-auto mt-8">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Home className="w-5 h-5 text-blue-600" />
                <Paragraph
                  size="md"
                  weight="semibold"
                  className="text-blue-900"
                >
                  Home Delivery Only
                </Paragraph>
              </div>
              <Paragraph size="sm" className="text-blue-700">
                📦 Your premium hardcover book will be delivered to your
                doorstep in 7-10 business days
              </Paragraph>
            </div>
          </div>
        )}

      <PricingTierActions
        selectedPricingTier={selectedPricingTier || null}
        onBack={handleBack}
        onContinue={handleContinue}
      />
    </div>
  );
};
