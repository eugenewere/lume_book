import React, { useState, useCallback, useEffect, useRef } from "react";
import { useUploadedImageFile } from "../../../../hooks/useUploadedImageFile";
import { useAppDispatch } from "../../../../store";
import { flowsActions } from "../../../../store/flows/flows.actions";
import { BookCreationStep } from "../../StoryCreation/StoryCreationFlow";
import { useSelector } from "react-redux";
import { flowsSelectors } from "../../../../store/flows/flows.selectors";
import ImageCropper from "../ImageCropper";
import { Header } from "./Header";
import { UploadZone } from "./UploadZone";
import { PhotoExamples } from "./PhotoExamples";
import { uploadApiService } from "../../../../services/http/upload.service";

// Define the interface locally in the file
interface PhotoUploadState {
  isUploading: boolean;
  photoUrl?: File;
  error?: string;
}

interface PhotoUploadStepProps {
  showBackButton?: boolean;
  isInFlow?: boolean;
  handleIsTransition: (isTransitioning: boolean) => void;
}

export const PhotoUploadStep: React.FC<PhotoUploadStepProps> = ({
  showBackButton = true,
  handleIsTransition,
}) => {
  const dispatch = useAppDispatch();
  const childProfile = useSelector(flowsSelectors.childProfile);
  const uploadedImageSrc = useSelector(flowsSelectors.uploadedImageSrc);
  const uploadedImageFile = useUploadedImageFile();

  const [uploadState, setUploadState] = useState<PhotoUploadState>({
    isUploading: false,
    photoUrl: uploadedImageFile || undefined,
  });
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    uploadedImageSrc || null
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Cropping states
  const [isCropping, setIsCropping] = useState(false);
  const [imageSrc, setImageSrc] = useState<string>("");

  // Update uploadState if uploadedImageFile changes
  useEffect(() => {
    if (uploadedImageFile && !uploadState.photoUrl) {
      setUploadState((prevState: PhotoUploadState) => ({
        ...prevState,
        photoUrl: uploadedImageFile,
      }));

      if (uploadedImageSrc) {
        setPreviewUrl(uploadedImageSrc);
      }
    }
  }, [uploadedImageFile, uploadState.photoUrl, uploadedImageSrc]);

  // Common function to process an image file
  const processImageFile = useCallback((file: File) => {
    // Check if file is one of the accepted types
    if (!["image/jpeg", "image/jpg", "image/png"].includes(file.type)) {
      setUploadState({
        isUploading: false,
        error: "Please upload a JPG, JPEG, or PNG file",
      });
      return;
    }

    try {
      // Create a data URL for the cropper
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

  // Function to handle drag and drop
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
    handleIsTransition(true);
    dispatch(
      flowsActions.setBookCreationFlowStep(BookCreationStep.CHILD_PROFILE)
    );
    handleIsTransition(false);
  }, [handleIsTransition]);

  const handlePhotoUploaded = useCallback(
    async (file: File, uploadedImageSrc: string) => {
      handleIsTransition(true);
      const response = await uploadApiService.controlledUploadTempFile(file);
      console.log(response);
      // dispatch(
      //   flowsActions.setBookCreationUploadedImage({
      //     fileName: file.name,
      //     type: file.type,
      //     size: file.size,
      //     lastModified: file.lastModified,
      //     src: uploadedImageSrc,
      //   })
      // );

      if (childProfile) {
        dispatch(
          flowsActions.setBookCreationFlowStep(BookCreationStep.STORY_SELECTION)
        );
      } else {
        dispatch(
          flowsActions.setBookCreationFlowStep(BookCreationStep.CHILD_PROFILE)
        );
      }
      handleIsTransition(false);
    },
    [childProfile, handleIsTransition]
  );

  // Handle crop completion
  const handleCropComplete = useCallback(
    (croppedImage: File) => {
      // Create preview
      const uploadedImageSrc = URL.createObjectURL(croppedImage);
      setPreviewUrl(uploadedImageSrc);

      // Update state
      setUploadState({
        isUploading: false,
        photoUrl: croppedImage,
      });

      // Reset cropping state
      setIsCropping(false);
      setImageSrc("");

      // Call the callback
      handlePhotoUploaded(croppedImage, uploadedImageSrc);
    },
    [handlePhotoUploaded]
  );

  // Cancel cropping
  const handleCropCancel = useCallback(() => {
    setIsCropping(false);
    setImageSrc("");
  }, []);

  const handleClearUploadedImage = useCallback(() => {
    setUploadState({ isUploading: false });
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    dispatch(flowsActions.clearBookCreationUploadedImage());
  }, []);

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
            previewUrl={previewUrl}
            isUploading={uploadState.isUploading}
            error={uploadState.error}
            onFileChange={handleFileChange}
            onClearImage={handleClearUploadedImage}
            ref={fileInputRef}
          />

          <PhotoExamples />
        </div>
      </div>
    </div>
  );
};
