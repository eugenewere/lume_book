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
import { ModalBase } from "../../ui/modals/ModalBase";
import { ROUTES } from "../../../constants/app";
import { AuthenticationStep } from "./AuthenticationStep";
import { useScrollLock } from "../../../hooks/useScrollLock";

export enum BookCreationStep {
  CHILD_PROFILE = "CHILD_PROFILE",
  AUTH = "AUTH",
  PROFILE_SELECTION = "PROFILE_SELECTION",
  PHOTO_UPLOAD = "PHOTO_UPLOAD",
  STORY_PREVIEW = "STORY_PREVIEW",
  STORY_SELECTION = "STORY_SELECTION",
  CUSTOMIZE_STORY = "CUSTOMIZE_STORY",
}

export const StoryCreationFlow: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useScrollLock(true);
  const currentStep = useSelector(flowsSelectors.bookCreationFlowStep);

  const [isOpen, setIsOpen] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (!currentStep) {
      dispatch(
        flowsActions.setBookCreationFlowStep(BookCreationStep.CHILD_PROFILE)
      );
    }
  }, [currentStep]);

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

  const handleLoginRedirect = useCallback(() => {
    handleCloseTransition();
    navigate(ROUTES.LOGIN);
  }, []);

  return (
    <ModalBase
      isOpen={isOpen}
      onClose={handleCloseTransition}
      isTransitioning={isTransitioning}
    >
      {currentStep === BookCreationStep.CHILD_PROFILE && (
        <ChildProfileForm handleStepNavigation={handleStepNavigation} />
      )}

      {currentStep === BookCreationStep.AUTH && (
        <AuthenticationStep onLoginRedirect={handleLoginRedirect} />
      )}

      {currentStep === BookCreationStep.PHOTO_UPLOAD && (
        <PhotoUploadStep
          handleStepNavigation={handleStepNavigation}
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
    </ModalBase>
  );
};
