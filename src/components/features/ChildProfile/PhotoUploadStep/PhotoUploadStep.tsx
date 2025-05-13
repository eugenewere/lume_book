import React, { useState, useCallback, useEffect, useRef } from "react";
import { useAppDispatch } from "../../../../store";
import { flowsActions } from "../../../../store/flows/flows.actions";
import { BookCreationStep } from "../../StoryCreation/StoryCreationFlow";
import { useSelector } from "react-redux";
import { flowsSelectors } from "../../../../store/flows/flows.selectors";
import ImageCropper from "../ImageCropper";
import { Header } from "./Header";
import { UploadZone } from "./UploadZone";
import { PhotoExamples } from "./PhotoExamples";
import { flowsThunkActions } from "../../../../store/flows/flows-builders/flows.thunk-builder";

interface PhotoUploadState {
  isUploading: boolean;
  photoUrl?: string;
  error?: string;
}

interface PhotoUploadStepProps {
  showBackButton?: boolean;
  isInFlow?: boolean;
  handleStepNavigation: (step: BookCreationStep) => void;
}

export const PhotoUploadStep: React.FC<PhotoUploadStepProps> = ({
  showBackButton = true,
  handleStepNavigation,
}) => {
  const dispatch = useAppDispatch();
  const childProfile = useSelector(flowsSelectors.childProfile);
  const selectedStoryId = useSelector(flowsSelectors.selectedStoryId);

  const [uploadState, setUploadState] = useState<PhotoUploadState>({
    isUploading: false,
    photoUrl: childProfile?.originalChildImageUrl || undefined,
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isCropping, setIsCropping] = useState(false);
  const [imageSrc, setImageSrc] = useState<string>("");

  useEffect(() => {
    if (childProfile?.originalChildImageUrl && !uploadState.photoUrl) {
      setUploadState((prevState: PhotoUploadState) => ({
        ...prevState,
        photoUrl: childProfile.originalChildImageUrl,
      }));
    }
  }, [childProfile?.originalChildImageUrl, uploadState.photoUrl]);

  const processImageFile = useCallback((file: File) => {
    if (!["image/jpeg", "image/jpg", "image/png"].includes(file.type)) {
      setUploadState({
        isUploading: false,
        error: "Please upload a JPG, JPEG, or PNG file",
      });
      return;
    }

    try {
      const reader = new FileReader();
      reader.onload = () => {
        setImageSrc(reader.result as string);
        setIsCropping(true);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Error reading file:", error);
      setUploadState({
        isUploading: false,
        error: "Failed to process image. Please try again.",
      });
    }
  }, []);

  const handleFileChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      processImageFile(file);
    },
    [processImageFile]
  );

  const handleDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      event.stopPropagation();

      const file = event.dataTransfer.files?.[0];
      if (!file) return;

      processImageFile(file);
    },
    [processImageFile]
  );

  const handleDragOver = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      event.stopPropagation();
    },
    []
  );

  const handleBackToProfile = useCallback(() => {
    handleStepNavigation(BookCreationStep.CHILD_PROFILE);
  }, [handleStepNavigation]);

  const handlePhotoUploaded = useCallback(
    async (file: File) => {
      if (!childProfile?._id) {
        await dispatch(
          flowsThunkActions.createUserChildProfileThunk({
            childProfile: childProfile!,
            file,
          })
        );
      }
    },
    [childProfile, handleStepNavigation]
  );

  const handleCropComplete = useCallback(
    (croppedImage: File) => {
      setUploadState({
        isUploading: false,
      });

      setIsCropping(false);
      setImageSrc("");

      handlePhotoUploaded(croppedImage);
    },
    [handlePhotoUploaded]
  );

  const handleCropCancel = useCallback(() => {
    setIsCropping(false);
    setImageSrc("");
  }, []);

  const handleClearUploadedImage = useCallback(() => {
    setUploadState({ isUploading: false });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    dispatch(flowsActions.clearBookCreationUploadedImage());
  }, []);

  const handleProceed = useCallback(() => {
    if (!uploadState.photoUrl) return;

    if (selectedStoryId) {
      handleStepNavigation(BookCreationStep.STORY_PREVIEW);
    } else {
      handleStepNavigation(BookCreationStep.STORY_SELECTION);
    }
  }, [selectedStoryId, uploadState.photoUrl, handleStepNavigation]);

  const proceedButton = uploadState.photoUrl ? (
    <button
      onClick={handleProceed}
      className="w-full px-4 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold rounded-lg shadow-md hover:from-purple-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 transition-all duration-300"
    >
      Continue
    </button>
  ) : null;

  if (isCropping) {
    return (
      <ImageCropper
        imageSrc={imageSrc}
        onCropComplete={handleCropComplete}
        onCancel={handleCropCancel}
        isLoading={uploadState.isUploading}
      />
    );
  }

  return (
    <div className="flex flex-col w-full h-full bg-[#1e2635] text-white overflow-hidden">
      <Header
        showBackButton={showBackButton}
        onBackClick={handleBackToProfile}
      />

      <div
        className="flex-1 w-full overflow-auto p-6"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <div className="flex flex-col items-center justify-center">
          <UploadZone
            previewUrl={uploadState.photoUrl}
            isUploading={uploadState.isUploading}
            error={uploadState.error}
            onFileChange={handleFileChange}
            onClearImage={handleClearUploadedImage}
            proceedButton={proceedButton}
            ref={fileInputRef}
          />

          <PhotoExamples />
        </div>
      </div>
    </div>
  );
};
