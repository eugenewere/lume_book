import React, { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { BookCreationStep } from "./StoryCreationFlow";
import { Button } from "../../ui/Button";
import { ArrowLeft, RefreshCw, Check, AlertTriangle } from "lucide-react";
import { storiesApiService } from "../../../services/http/stories.service";
import { ProfileInfo } from "../../../models/childInfo.model";
import { authSelectors } from "../../../store/auth/auth.selectors";
import { AuthRequiredComponent } from "./AuthRequiredComponent";
import { editorActions } from "../../../store/editor/editor.actions";
import { editorSelectors } from "../../../store/editor/editor.selectors";
import { useAppDispatch } from "../../../store";
import { flowsActions } from "../../../store/flows/flows.actions";
import { useNavigate } from "react-router-dom";
import { flowsSelectors } from "../../../store/flows/flows.selectors";
import { useUploadedImageFile } from "../../../hooks/useUploadedImageFile";

interface CustomizeStoryStepProps {}

export const CustomizeStoryStep: React.FC<CustomizeStoryStepProps> = ({}) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const childProfile = useSelector(flowsSelectors.childProfile);
  const uploadedImageFile = useUploadedImageFile();
  const uploadedImageSrc = useSelector(flowsSelectors.uploadedImageSrc);
  const hasUploadedImage = useSelector(flowsSelectors.hasUploadedImage);

  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [authError, setAuthError] = useState(false);
  const [generateError, setGenerateError] = useState<string | null>(null);
  const selectedStoryId = useSelector(editorSelectors.selectSelectedStoryId);
  const isAuthenticated = useSelector(authSelectors.selectIsAuthenticated);

  const handleGenerateImage = useCallback(async () => {
    if (
      !selectedStoryId ||
      !childProfile ||
      !hasUploadedImage ||
      !uploadedImageFile
    ) {
      return;
    }

    if (!isAuthenticated) {
      setAuthError(true);
      return;
    }

    setIsGenerating(true);
    setAuthError(false);
    setGenerateError(null);

    const profileInfo: ProfileInfo = {
      name: childProfile.name,
      age: childProfile.age,
      gender: childProfile.gender || "neutral", // Provide a default value
      eyeColor: childProfile.eyeColor || "brown", // Provide a default value
    };

    try {
      const generateStoryCoverResponse =
        await storiesApiService.controlledGenerateStoryCover({
          storyId: selectedStoryId.toString(),
          profileInfo,
          image: uploadedImageFile,
        });

      if (
        !generateStoryCoverResponse.isSucceeded ||
        !generateStoryCoverResponse.data
      ) {
        const errorMessage =
          typeof generateStoryCoverResponse.error === "string"
            ? generateStoryCoverResponse.error
            : "Failed to generate story cover. Please try again.";
        setGenerateError(errorMessage);
        setIsGenerating(false);
        return;
      }

      const imageUrls = generateStoryCoverResponse.data.imageUrls;

      if (imageUrls.length === 0) {
        setGenerateError("No images generated. Please try again.");
        setIsGenerating(false);
        return;
      }

      setGeneratedImages(imageUrls);
      setSelectedImageIndex(0);

      dispatch(
        editorActions.setChildBookInfo({
          childProfile,
          generatedCoverImage: imageUrls[0],
          uploadedImageSrc: generateStoryCoverResponse.data.childImageUrl,
        })
      );
    } catch (error) {
      console.error("Error generating story cover:", error);
      setGenerateError("An unexpected error occurred. Please try again later.");
    } finally {
      setIsGenerating(false);
    }
  }, [
    childProfile,
    hasUploadedImage,
    uploadedImageFile,
    selectedStoryId,
    isAuthenticated,
    dispatch,
  ]);

  React.useEffect(() => {
    if (
      generatedImages.length === 0 &&
      selectedStoryId &&
      hasUploadedImage &&
      uploadedImageFile &&
      !isGenerating &&
      isAuthenticated &&
      !authError &&
      !generateError
    ) {
      handleGenerateImage();
    }
  }, [
    generatedImages.length,
    selectedStoryId,
    hasUploadedImage,
    uploadedImageFile,
    isGenerating,
    isAuthenticated,
    authError,
    generateError,
    handleGenerateImage,
  ]);

  const handleImageSelect = (index: number) => {
    setSelectedImageIndex(index);
    dispatch(
      editorActions.setChildBookInfo({
        generatedCoverImage: generatedImages[index],
      })
    );
  };

  // Generate image when component mounts if we have all required data and user is authenticated

  const onBack = useCallback(() => {
    dispatch(
      flowsActions.setBookCreationFlowStep(BookCreationStep.STORY_SELECTION)
    );
  }, []);

  const handleApprove = useCallback(() => {
    navigate("/editor");
    dispatch(flowsActions.resetBookCreation());
  }, []);

  // Render auth error UI if needed
  if (authError) {
    return (
      <AuthRequiredComponent
        onBack={onBack}
        message="You need to be signed in to generate a personalized story cover. Please sign in to continue."
      />
    );
  }

  return (
    <div className="p-6 h-full w-full overflow-auto bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="flex items-center mb-6">
        {!isGenerating && onBack && (
          <button
            onClick={onBack}
            className="mr-3 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Go back"
            disabled={isGenerating}
          >
            <ArrowLeft size={20} className="text-white" />
          </button>
        )}
        <h2 className="text-2xl font-bold text-white">
          {childProfile?.name}'s Book Preview
        </h2>
      </div>

      {generateError && (
        <div className="mb-6 bg-red-500/20 border border-red-500/40 rounded-lg p-4 flex items-start">
          <AlertTriangle
            className="text-red-400 mr-3 flex-shrink-0 mt-0.5"
            size={20}
          />
          <div>
            <p className="text-white font-medium mb-1">
              Error Generating Cover
            </p>
            <p className="text-red-200 text-sm">{generateError}</p>
          </div>
        </div>
      )}

      <div className="flex flex-col items-center">
        {/* Original photo reminder */}
        {hasUploadedImage && childProfile && (
          <div className="mb-6 flex items-center bg-slate-700/40 backdrop-blur-sm rounded-xl p-4 shadow-md border border-slate-600/30 w-full">
            <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-amber-300/70 mr-4">
              <img
                src={uploadedImageSrc}
                alt={`${childProfile.name}'s profile`}
                className="h-full w-full object-cover"
                onError={(e) =>
                  console.error("Error displaying customize image:", e)
                }
              />
            </div>
            <div>
              <p className="text-white text-sm mb-1">Creating a story for:</p>
              <p className="text-amber-300 font-semibold">
                {childProfile.name}, {childProfile.age} years old
              </p>
            </div>
          </div>
        )}

        {/* Main image container - AI generated image or placeholder */}
        <div className="mb-8 mt-4 w-full max-w-sm mx-auto">
          <div className="rounded-lg overflow-hidden border-4 border-amber-300/50 shadow-lg bg-white">
            {isGenerating && !generateError ? (
              <div className="aspect-[4/5] flex flex-col items-center justify-center bg-slate-700/40 p-8">
                <div className="w-20 h-20 rounded-full bg-primary-600/20 p-3 mb-6 flex items-center justify-center">
                  <svg
                    className="w-12 h-12 text-primary-600 animate-spin"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  Creating Magic...
                </h3>
                <p className="text-center text-slate-300">
                  Our AI is generating personalized book covers with{" "}
                  {childProfile?.name}'s image.
                </p>
                <p className="text-center text-slate-400 text-sm mt-2">
                  This may take a few moments.
                </p>
              </div>
            ) : generatedImages.length > 0 ? (
              <img
                src={generatedImages[selectedImageIndex]}
                alt={`${childProfile?.name}'s book cover`}
                className="w-full aspect-[4/5] object-cover"
              />
            ) : (
              <div className="aspect-[4/5] flex flex-col items-center justify-center bg-slate-700/40 p-8">
                <p className="text-center text-slate-300">
                  {generateError
                    ? "Failed to generate. Please try again."
                    : `Click "Generate Image" to create a personalized book cover for ${childProfile?.name}.`}
                </p>
              </div>
            )}
          </div>
          <p className="text-center text-white mt-4 font-medium">
            {isGenerating && !generateError
              ? "Generating book covers..."
              : generatedImages.length > 0
              ? "Book Cover Preview"
              : "Ready to generate cover"}
          </p>

          {/* Image selection thumbnails */}
          {generatedImages.length > 1 && (
            <div className="flex justify-center gap-3 mt-4">
              {generatedImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => handleImageSelect(index)}
                  className={`relative rounded-md overflow-hidden h-16 w-12 border-2 transition-all ${
                    selectedImageIndex === index
                      ? "border-amber-400 scale-110"
                      : "border-slate-600 opacity-70"
                  }`}
                >
                  <img
                    src={image}
                    alt={`Cover option ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                  {selectedImageIndex === index && (
                    <div className="absolute bottom-0 right-0 bg-amber-500 rounded-tl-md p-0.5">
                      <Check size={10} className="text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex gap-4 justify-center mt-6">
          <Button
            variant="outline"
            onClick={onBack}
            disabled={isGenerating}
            className="min-w-32"
          >
            Back
          </Button>
          {generatedImages.length > 0 ? (
            <>
              <Button
                variant="secondary"
                onClick={handleGenerateImage}
                disabled={isGenerating}
                className="min-w-32"
                isLoading={isGenerating}
              >
                <RefreshCw size={16} className="mr-1" />
                {isGenerating ? "Generating..." : "Regenerate"}
              </Button>
              <Button
                variant="primary"
                onClick={handleApprove}
                disabled={isGenerating}
                className="min-w-32 bg-gradient-to-r from-amber-500 to-amber-600"
              >
                Approve Image
              </Button>
            </>
          ) : (
            <Button
              variant="primary"
              onClick={handleGenerateImage}
              disabled={isGenerating}
              className="min-w-32 bg-gradient-to-r from-amber-500 to-amber-600"
              isLoading={isGenerating}
            >
              {isGenerating ? "Generating..." : "Generate Image"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
