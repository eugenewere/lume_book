import React, { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ChildProfileForm } from "../ChildProfile/ChildProfileForm";
import { flowsActions } from "../../../store/flows/flows.actions";
import { PhotoUploadStep } from "../ChildProfile/PhotoUploadStep/PhotoUploadStep";
import { StorySelectionStep } from "./StorySelectionStep";
import { CustomizeStoryStep } from "./CustomizeStoryStep/CustomizeStoryStep";
import { X } from "lucide-react";
import { flowsSelectors } from "../../../store/flows/flows.selectors";
import { useScrollLock } from "../../../hooks/useScrollLock";
import { StoryPreviewStep } from "./StoryPreviewStep/StoryPreviewStep";

export enum BookCreationStep {
  CHILD_PROFILE = "CHILD_PROFILE",
  PHOTO_UPLOAD = "PHOTO_UPLOAD",
  STORY_PREVIEW = "STORY_PREVIEW",
  STORY_SELECTION = "STORY_SELECTION",
  CUSTOMIZE_STORY = "CUSTOMIZE_STORY",
}

export const StoryCreationFlow: React.FC = () => {
  const dispatch = useDispatch();
  const currentStep = useSelector(flowsSelectors.bookCreationFlowStep);
  const selectedStoryId = useSelector(flowsSelectors.selectedStoryId);

  const [isOpen, setIsOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  useScrollLock(isOpen);

  useEffect(() => {
    setIsOpen(true);
    if (!currentStep) {
      dispatch(
        flowsActions.setBookCreationFlowStep(BookCreationStep.CHILD_PROFILE)
      );
    }
  }, []);

  const handleCloseTransition = () => {
    setIsOpen(false);
    dispatch(flowsActions.closeBookCreation());
  };

  const handleIsTransition = useCallback((isTransitioning: boolean) => {
    setIsTransitioning(isTransitioning);
  }, []);

  const handleStepNavigation = useCallback(
    (step: BookCreationStep) => {
      handleIsTransition(true);
      dispatch(flowsActions.setBookCreationFlowStep(step));
      handleIsTransition(false);
    },
    [handleIsTransition]
  );

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-300 ${
        isOpen ? "backdrop-blur-sm" : "backdrop-blur-none pointer-events-none"
      }`}
    >
      {/* Backdrop overlay */}
      <div
        className={`absolute inset-0 bg-black transition-opacity duration-300 ${
          isOpen ? "bg-opacity-60" : "bg-opacity-0"
        }`}
        onClick={handleCloseTransition}
      />

      {/* Modal container */}
      <div
        className={`relative z-10 h-[85vh] w-full max-w-3xl overflow-hidden rounded-lg bg-[#1e2635] shadow-2xl transition-all duration-300 ${
          isOpen
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 translate-y-8"
        }`}
      >
        {/* Close button */}
        <button
          onClick={handleCloseTransition}
          className="absolute right-4 top-4 rounded-full p-1 text-gray-400 hover:bg-gray-800 hover:text-white transition-colors z-20"
          aria-label="Close"
        >
          <X size={24} />
        </button>

        {/* Modal content with transitions between steps */}
        <div
          className={`h-full w-full transition-opacity duration-300 ${
            isTransitioning ? "opacity-0" : "opacity-100"
          }`}
        >
          {currentStep === BookCreationStep.CHILD_PROFILE && (
            <ChildProfileForm handleStepNavigation={handleStepNavigation} />
          )}

          {currentStep === BookCreationStep.PHOTO_UPLOAD && (
            <PhotoUploadStep
              handleIsTransition={handleIsTransition}
              showBackButton={true}
              isInFlow={true}
            />
          )}

          {currentStep === BookCreationStep.STORY_SELECTION && (
            <StorySelectionStep handleStepNavigation={handleStepNavigation} />
          )}

          {currentStep === BookCreationStep.STORY_PREVIEW && (
            <StoryPreviewStep handleStepNavigation={handleStepNavigation} />
          )}

          {currentStep === BookCreationStep.CUSTOMIZE_STORY && (
            <CustomizeStoryStep />
          )}
        </div>
      </div>
    </div>
  );
};
