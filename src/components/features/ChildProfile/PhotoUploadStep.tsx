import React, { useState, useCallback, useRef, useEffect } from "react";
import { Button } from "../../ui/Button";
import ImageCropper from "./ImageCropper";
import { useUploadedImageFile } from "../../../hooks/useUploadedImageFile";

// Define the interface locally in the file
interface PhotoUploadState {
  isUploading: boolean;
  photoUrl?: File;
  error?: string;
}

// Import good and bad example images
import goodExample1 from "../../../assets/images/examples/good/1.png";
import goodExample2 from "../../../assets/images/examples/good/2.png";
import goodExample3 from "../../../assets/images/examples/good/3.png";
import goodExample4 from "../../../assets/images/examples/good/4.png";
import badExample1 from "../../../assets/images/examples/bad/1.png";
import badExample2 from "../../../assets/images/examples/bad/2.png";
import badExample3 from "../../../assets/images/examples/bad/3.png";
import badExample4 from "../../../assets/images/examples/bad/4.png";
import { useAppDispatch } from "../../../store";
import { flowsActions } from "../../../store/flows/flows.actions";
import { BookCreationStep } from "../StoryCreation/StoryCreationFlow";
import { useSelector } from "react-redux";
import { flowsSelectors } from "../../../store/flows/flows.selectors";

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

  const handleBackToProfile = () => {
    handleIsTransition(true);
    dispatch(
      flowsActions.setBookCreationFlowStep(BookCreationStep.CHILD_PROFILE)
    );
    handleIsTransition(false);
  };

  const handlePhotoUploaded = (file: File, uploadedImageSrc: string) => {
    handleIsTransition(true);

    dispatch(
      flowsActions.setBookCreationUploadedImage({
        fileName: file.name,
        type: file.type,
        size: file.size,
        lastModified: file.lastModified,
        src: uploadedImageSrc,
      })
    );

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
  };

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
      {/* Header with navigation - no horizontal padding to reach edges */}
      <div className="flex items-center justify-between py-4 px-6 border-b border-gray-700 w-full">
        {showBackButton && (
          <button
            onClick={handleBackToProfile}
            className="flex items-center text-gray-400 hover:text-white"
            aria-label="Go back"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back
          </button>
        )}
        <h1 className="text-xl font-medium text-white">Upload Photo</h1>
        <div className="w-16"></div> {/* Spacer for balance */}
      </div>

      {/* Main content with padding */}
      <div
        className="flex-1 w-full overflow-auto p-6"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <div className="flex flex-col items-center justify-center">
          <div className="bg-gray-800 rounded-xl p-8 w-full max-w-md mb-6">
            <div className="flex flex-col items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="mb-4 h-12 w-12 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <h3 className="mb-2 text-xl font-semibold">Upload File</h3>
              <p className="mb-4 text-center text-gray-400">
                Accepted file types: JPG, JPEG, and PNG
              </p>

              {previewUrl ? (
                <div className="w-full max-w-xs">
                  <div className="mb-4 flex flex-col items-center">
                    <div className="h-32 w-32 mb-2 rounded-full overflow-hidden">
                      <img
                        src={previewUrl}
                        alt="Uploaded preview"
                        className="h-full w-full object-cover"
                        onLoad={() =>
                          console.log("Preview image loaded successfully")
                        }
                        onError={(e) =>
                          console.error("Error loading preview:", e)
                        }
                      />
                    </div>
                    <p className="text-green-500">
                      Photo uploaded successfully!
                    </p>
                  </div>
                  <Button
                    fullWidth
                    variant="secondary"
                    onClick={() => {
                      setUploadState({ isUploading: false });
                      setPreviewUrl(null);
                      if (fileInputRef.current) {
                        fileInputRef.current.value = "";
                      }
                    }}
                  >
                    Upload a different photo
                  </Button>
                </div>
              ) : (
                <div className="w-full max-w-xs">
                  <input
                    type="file"
                    id="file-upload"
                    ref={fileInputRef}
                    className="hidden"
                    accept="image/jpeg,image/jpg,image/png"
                    onChange={handleFileChange}
                    disabled={uploadState.isUploading}
                  />
                  <Button
                    fullWidth
                    variant="primary"
                    disabled={uploadState.isUploading}
                    isLoading={uploadState.isUploading}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {uploadState.isUploading ? "Processing..." : "Choose File"}
                  </Button>
                </div>
              )}

              {uploadState.error && (
                <p className="mt-2 text-red-500">{uploadState.error}</p>
              )}

              <p className="mt-3 text-center text-gray-400">
                or drag and drop your image here
              </p>
            </div>
          </div>

          {/* Photo examples section - 2-column grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl">
            {/* Good examples */}
            <div className="bg-gray-700 rounded-lg p-4">
              <div className="mb-2 flex items-center">
                <svg
                  className="mr-2 h-5 w-5 text-green-500"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <h3 className="text-lg font-medium">Good Photo Examples</h3>
              </div>
              <p className="mb-3 text-gray-300 text-sm">
                We need a close-up selfie of one person, facing the camera and
                smiling
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { src: goodExample1, alt: "Good example 1" },
                  { src: goodExample2, alt: "Good example 2" },
                  { src: goodExample3, alt: "Good example 3" },
                  { src: goodExample4, alt: "Good example 4" },
                ].map((image, index) => (
                  <div
                    key={`good-${index}`}
                    className="aspect-square overflow-hidden rounded-md bg-gray-600"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Bad examples */}
            <div className="bg-gray-700 rounded-lg p-4">
              <div className="mb-2 flex items-center">
                <svg
                  className="mr-2 h-5 w-5 text-red-500"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="15" y1="9" x2="9" y2="15"></line>
                  <line x1="9" y1="9" x2="15" y2="15"></line>
                </svg>
                <h3 className="text-lg font-medium">Bad Photo Examples</h3>
              </div>
              <p className="mb-3 text-gray-300 text-sm">
                Group photos, face covered (sunglasses/mask), animals, badly
                visible face, full-body shots
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { src: badExample1, alt: "Bad example 1" },
                  { src: badExample2, alt: "Bad example 2" },
                  { src: badExample3, alt: "Bad example 3" },
                  { src: badExample4, alt: "Bad example 4" },
                ].map((image, index) => (
                  <div
                    key={`bad-${index}`}
                    className="aspect-square overflow-hidden rounded-md bg-gray-600"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
