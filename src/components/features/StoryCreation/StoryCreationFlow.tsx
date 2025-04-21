import React, { useState, useEffect, useCallback, useRef } from "react";
import { useDispatch } from "react-redux";
import { ChildProfileForm } from "../ChildProfile/ChildProfileForm";
import { ChildProfile } from "../../../types/child/child.types";
import { BookCreationStep } from "../../../store/flows/flows.types";
import { flowsActions } from "../../../store/flows/flows.actions";
import { PhotoUploadStep } from "../ChildProfile/PhotoUploadStep";
import { StorySelectionStep } from "./StorySelectionStep";
import { CustomizeStoryStep } from "./CustomizeStoryStep";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { editorActions } from "../../../store/editor/editor.actions";

export type stepsSharedDataRef = {
  childProfile?: ChildProfile;
  uploadedImageFile?: File;
  uploadedImageSrc?: string;
};

export const StoryCreationFlow: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const stepsSharedDataRef = useRef<stepsSharedDataRef>({});

  const [isOpen, setIsOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [currentStep, setCurrentStep] = useState<BookCreationStep>(
    BookCreationStep.CHILD_PROFILE
  );

  useEffect(() => {
    setIsOpen(true);
  }, []);

  const handleProfileSubmit = () => {
    setIsTransitioning(true);
    if (!stepsSharedDataRef.current.uploadedImageFile) {
      setCurrentStep(BookCreationStep.PHOTO_UPLOAD);
    } else {
      setCurrentStep(BookCreationStep.STORY_SELECTION);
    }
    setIsTransitioning(false);
  };

  const handlePhotoUploaded = (file: File, uploadedImageSrc: string) => {
    setIsTransitioning(true);
    stepsSharedDataRef.current.uploadedImageFile = file;
    stepsSharedDataRef.current.uploadedImageSrc = uploadedImageSrc;

    if (stepsSharedDataRef.current.childProfile) {
      setCurrentStep(BookCreationStep.STORY_SELECTION);
    } else {
      setCurrentStep(BookCreationStep.CHILD_PROFILE);
    }
    setIsTransitioning(false);
  };

  const handleBackToProfile = () => {
    setIsTransitioning(true);
    setCurrentStep(BookCreationStep.CHILD_PROFILE);
    setIsTransitioning(false);
  };

  const handleStorySelected = (storyId: string) => {
    setIsTransitioning(true);
    setCurrentStep(BookCreationStep.CUSTOMIZE_STORY);
    setIsTransitioning(false);

    dispatch(editorActions.setChildBookInfo({ selectedStoryId: storyId }));
  };

  const handleCloseTransition = () => {
    setIsOpen(false);
    dispatch(flowsActions.resetBookCreation());
  };

  const handleApprove = useCallback(() => {
    navigate("/editor");
    dispatch(flowsActions.resetBookCreation());
  }, [
    stepsSharedDataRef.current.uploadedImageSrc,
    stepsSharedDataRef.current.childProfile,
  ]);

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
            <ChildProfileForm
              onSubmit={handleProfileSubmit}
              stepsSharedData={stepsSharedDataRef.current}
              onPhotoUploadClick={() =>
                setCurrentStep(BookCreationStep.PHOTO_UPLOAD)
              }
            />
          )}

          {currentStep === BookCreationStep.PHOTO_UPLOAD && (
            <PhotoUploadStep
              onBack={handleBackToProfile}
              onPhotoUploaded={handlePhotoUploaded}
              showBackButton={true}
              isInFlow={true}
              initialPhotoUrl={
                stepsSharedDataRef.current.uploadedImageFile || undefined
              }
            />
          )}

          {currentStep === BookCreationStep.STORY_SELECTION && (
            <StorySelectionStep
              stepsSharedData={stepsSharedDataRef.current}
              onStorySelected={handleStorySelected}
              onBack={() => setCurrentStep(BookCreationStep.CHILD_PROFILE)}
            />
          )}

          {currentStep === BookCreationStep.CUSTOMIZE_STORY && (
            <CustomizeStoryStep
              stepsSharedData={stepsSharedDataRef.current}
              onBack={() => setCurrentStep(BookCreationStep.STORY_SELECTION)}
              onApprove={handleApprove}
            />
          )}
        </div>
      </div>
    </div>
  );
};
