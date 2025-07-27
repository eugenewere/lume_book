import React, { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Paragraph } from "../../../ui";
import { flowsActions } from "../../../../store/flows/flows.actions";
import { flowsSelectors } from "../../../../store/flows/flows.selectors";
import { appConfigSelectors } from "../../../../store/appConfig/appConfig.selectors";
import { PricingTier } from "../../../../models/countryPricing.model";
import { PricingTierHeader } from "./PricingTierHeader";
import { PricingTierCard } from "./PricingTierCard";
import { PricingTierActions } from "./PricingTierActions";
import { DeliveryOptions } from "./DeliveryOptions";
import { BookCreationStepEnum } from "../../../../enums/bookCreationFlow.enum";
import { editorActions } from "../../../../store/editor/editor.actions";
interface ChoosingPricingTierProps {
  handleStepNavigation: (step: BookCreationStepEnum) => void;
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
      dispatch(flowsActions.setSelectedPricingTier(pricingTier));
      dispatch(
        editorActions.setDeliveryOption({
          deliveryMethod: pricingTier.type,
          requiresPickup:
            pricingTier.type === "printed" ? requiresPickup : undefined,
        })
      );
    },
    [dispatch, requiresPickup]
  );

  const handleContinue = useCallback(() => {
    if (selectedPricingTier) {
      handleStepNavigation(BookCreationStepEnum.CUSTOMIZE_STORY);
    }
  }, [selectedPricingTier, handleStepNavigation]);

  const handleBack = useCallback(() => {
    handleStepNavigation(BookCreationStepEnum.STORY_PREVIEW);
  }, [handleStepNavigation]);

  const handleDeliveryOptionChange = useCallback(
    (requiresPickup: boolean) => {
      dispatch(flowsActions.setRequiresPickup(requiresPickup));
    },
    [dispatch]
  );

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

      {/* Delivery Options - Show only for printed books */}
      {selectedPricingTier?.type === "printed" && (
        <DeliveryOptions
          requiresPickup={requiresPickup}
          selectedTier={selectedPricingTier}
          currency={countryPricing.currency}
          onDeliveryOptionChange={handleDeliveryOptionChange}
        />
      )}

      <PricingTierActions
        selectedPricingTier={selectedPricingTier || null}
        onBack={handleBack}
        onContinue={handleContinue}
      />
    </div>
  );
};
