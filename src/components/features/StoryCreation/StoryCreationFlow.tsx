import React, { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ChildProfileForm } from "../ChildProfile/ChildProfileForm";
import { flowsActions } from "../../../store/flows/flows.actions";
import { PhotoUploadStep } from "../ChildProfile/PhotoUploadStep/PhotoUploadStep";
import { StorySelectionStep } from "./StorySelectionStep";
import { CustomizeStoryStep } from "./CustomizeStoryStep/CustomizeStoryStep";
import { flowsSelectors } from "../../../store/flows/flows.selectors";
import { StoryPreviewStep } from "./StoryPreviewStep/StoryPreviewStep";
import { ChoosingPricingTier } from "./ChoosingPricingTier/ChoosingPricingTier";
import { Modal, H2 } from "../../ui";
import { ROUTES } from "../../../constants/app.constants";
import { AuthenticationStep } from "./AuthenticationStep";
import { X } from "lucide-react";
import { Button } from "../../ui";
import { BeforeLeavingWarningModal } from "../../ui/modals";
import { useResumableGuestStoryCreation } from "../../../hooks/useResumableGuestStoryCreation";
import { StoryProgressStepsIndicator } from "./StoryProgressStepsIndicator";
import { BookCreationStepEnum } from "../../../enums/bookCreationFlow.enum";

const getStepTitle = (step?: BookCreationStepEnum): string => {
  switch (step) {
    case BookCreationStepEnum.CHILD_PROFILE:
      return "✨ Meet Your Little Hero";
    case BookCreationStepEnum.AUTH:
      return "🔐 Quick Verification";
    case BookCreationStepEnum.PHOTO_UPLOAD:
      return "📸 Share Their Smile";
    case BookCreationStepEnum.STORY_SELECTION:
      return "📚 Pick an Adventure";
    case BookCreationStepEnum.STORY_PREVIEW:
      return "👀 Sneak Peek Time";
    case BookCreationStepEnum.CHOOSING_PRICING_TIER:
      return "🎁 Choose Your Magic";
    case BookCreationStepEnum.CUSTOMIZE_STORY:
      return "🎨 Create the Magic";
    default:
      return "✨ Create Your Story";
  }
};

export const StoryCreationFlow: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentStep = useSelector(flowsSelectors.bookCreationFlowStep);
  const { clearGuestStoryCreationFlowState } = useResumableGuestStoryCreation();

  const [isOpen, setIsOpen] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isBeforeLeavingWarningModalOpen, setIsBeforeLeavingWarningModalOpen] =
    useState(false);

  useEffect(() => {
    if (!currentStep) {
      dispatch(
        flowsActions.setBookCreationFlowStep(BookCreationStepEnum.CHILD_PROFILE)
      );
    }
  }, [currentStep]);

  const handleCloseFlow = useCallback(() => {
    dispatch(flowsActions.closeBookCreation());
    clearGuestStoryCreationFlowState();
  }, [clearGuestStoryCreationFlowState]);

  const handleCloseTransition = useCallback(() => {
    if (currentStep === BookCreationStepEnum.CUSTOMIZE_STORY) {
      setIsBeforeLeavingWarningModalOpen(true);
      return;
    }

    setIsOpen(false);
    handleCloseFlow();
  }, [currentStep, handleCloseFlow]);

  const handleIsTransition = useCallback((isTransitioning: boolean) => {
    setIsTransitioning(isTransitioning);
  }, []);

  const handleStepNavigation = useCallback(
    (step: BookCreationStepEnum) => {
      handleIsTransition(true);
      dispatch(flowsActions.setBookCreationFlowStep(step));
      setTimeout(() => {
        handleIsTransition(false);
      }, 100);
    },
    [handleIsTransition]
  );

  const handleLoginRedirect = useCallback(() => {
    handleCloseTransition();
    navigate(ROUTES.LOGIN);
  }, [handleCloseTransition, navigate]);

  const handleCloseBeforeLeavingWarningModal = useCallback(() => {
    setIsBeforeLeavingWarningModalOpen(false);
  }, []);

  const renderStepContent = useCallback(() => {
    switch (currentStep) {
      case BookCreationStepEnum.CHILD_PROFILE:
        return <ChildProfileForm handleStepNavigation={handleStepNavigation} />;
      case BookCreationStepEnum.AUTH:
        return <AuthenticationStep onLoginRedirect={handleLoginRedirect} />;
      case BookCreationStepEnum.PHOTO_UPLOAD:
        return (
          <PhotoUploadStep
            handleStepNavigation={handleStepNavigation}
            showBackButton={true}
            isInFlow={true}
          />
        );
      case BookCreationStepEnum.STORY_SELECTION:
        return (
          <StorySelectionStep handleStepNavigation={handleStepNavigation} />
        );
      case BookCreationStepEnum.STORY_PREVIEW:
        return <StoryPreviewStep handleStepNavigation={handleStepNavigation} />;
      case BookCreationStepEnum.CHOOSING_PRICING_TIER:
        return (
          <ChoosingPricingTier handleStepNavigation={handleStepNavigation} />
        );
      case BookCreationStepEnum.CUSTOMIZE_STORY:
        return <CustomizeStoryStep />;
      default:
        return null;
    }
  }, [currentStep, handleStepNavigation, handleLoginRedirect]);

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={handleCloseTransition}
        size="xl"
        placement="center"
        closeOnOverlayClick={false}
        closeOnEsc={true}
        showCloseButton={false}
        className="max-w-4xl w-full mx-4 max-h-[90vh]"
      >
        <div className="flex flex-col max-h-[90vh] bg-white dark:bg-gray-900 rounded-lg overflow-hidden">
          {/* Clean Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 flex-shrink-0">
            <H2
              size="lg"
              weight="semibold"
              variant="default"
              className="truncate"
            >
              {getStepTitle(currentStep)}
            </H2>
            <Button
              variant="ghost"
              size="sm"
              colorScheme="neutral"
              onClick={handleCloseTransition}
              aria-label="Close modal"
              className="hover:bg-gray-100 dark:hover:bg-gray-800 flex-shrink-0 ml-4"
            >
              <X size={20} />
            </Button>
          </div>

          <StoryProgressStepsIndicator currentStep={currentStep} />

          <div
            className={`flex-1 overflow-y-auto overflow-x-hidden bg-white dark:bg-gray-900 transition-opacity duration-300 min-h-0 ${
              isTransitioning ? "opacity-50" : "opacity-100"
            }`}
          >
            <div className="p-6">{renderStepContent()}</div>
          </div>
        </div>
      </Modal>
      <BeforeLeavingWarningModal
        isOpen={isBeforeLeavingWarningModalOpen}
        onConfirm={handleCloseFlow}
        onClose={handleCloseBeforeLeavingWarningModal}
      />
    </>
  );
};
