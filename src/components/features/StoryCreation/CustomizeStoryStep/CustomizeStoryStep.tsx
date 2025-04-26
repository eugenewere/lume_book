import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { BookCreationStep } from "../StoryCreationFlow";
import { ArrowLeft } from "lucide-react";
import { storiesApiService } from "../../../../services/http/stories.service";
import { authSelectors } from "../../../../store/auth/auth.selectors";
import { AuthRequiredComponent } from "../AuthRequiredComponent";
import { editorActions } from "../../../../store/editor/editor.actions";
import { editorSelectors } from "../../../../store/editor/editor.selectors";
import { useAppDispatch } from "../../../../store";
import { flowsActions } from "../../../../store/flows/flows.actions";
import { useNavigate } from "react-router-dom";
import { flowsSelectors } from "../../../../store/flows/flows.selectors";
import { useUploadedImageFile } from "../../../../hooks/useUploadedImageFile";
import { useSocketImage } from "../../../../hooks/useSocketImage";
import { PredictionStatus } from "../../../../enums/prediction.enum";
import {
  ChildProfileHeader,
  ErrorMessage,
  BookCoverImage,
  ImageSelector,
  ActionButtons,
} from "./";

interface CustomizeStoryStepProps {}

export const CustomizeStoryStep: React.FC<CustomizeStoryStepProps> = ({}) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { imageMap, status, error, reset, getImagesByIndex } = useSocketImage();
  console.log("imageMap", imageMap);

  const childProfile = useSelector(flowsSelectors.childProfile);
  const uploadedImageFile = useUploadedImageFile();
  const uploadedImageSrc = useSelector(flowsSelectors.uploadedImageSrc);
  const hasUploadedImage = useSelector(flowsSelectors.hasUploadedImage);
  const selectedStoryId = useSelector(editorSelectors.selectSelectedStoryId);
  const isAuthenticated = useSelector(authSelectors.selectIsAuthenticated);

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const isGenerating = status === PredictionStatus.PROCESSING;
  const generatedImageUrls = useMemo(() => {
    const imageUrls = getImagesByIndex(selectedImageIndex);
    return imageUrls || [];
  }, [getImagesByIndex, selectedImageIndex]);

  const handleGenerateImage = useCallback(async () => {
    console.log("selectedStoryId", selectedStoryId);
    console.log("childProfile", childProfile);
    console.log("hasUploadedImage", hasUploadedImage);
    console.log("uploadedImageFile", uploadedImageFile);

    if (
      !selectedStoryId ||
      !childProfile ||
      !hasUploadedImage ||
      !uploadedImageFile
    ) {
      return;
    }

    if (!isAuthenticated) {
      return;
    }

    await storiesApiService.controlledGenerateStoryCover({
      storyId: selectedStoryId.toString(),
      profileInfo: { ...childProfile },
      image: uploadedImageFile,
    });
  }, [
    childProfile,
    hasUploadedImage,
    uploadedImageFile,
    selectedStoryId,
    isAuthenticated,
  ]);

  useEffect(() => {
    handleGenerateImage();
  }, []);

  const handleImageSelect = (index: number) => {
    setSelectedImageIndex(index);
    dispatch(
      editorActions.setChildBookInfo({
        generatedCoverImage: generatedImageUrls[index],
      })
    );
  };

  const onBack = useCallback(() => {
    dispatch(
      flowsActions.setBookCreationFlowStep(BookCreationStep.STORY_SELECTION)
    );
  }, []);

  const handleApprove = useCallback(() => {
    navigate("/editor");
    dispatch(flowsActions.resetBookCreation());
  }, []);

  if (!isAuthenticated) {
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

      {error && <ErrorMessage message={error} />}

      <div className="flex flex-col items-center">
        {/* Child profile header */}
        {hasUploadedImage && childProfile && (
          <ChildProfileHeader
            childProfile={childProfile}
            uploadedImageSrc={uploadedImageSrc}
          />
        )}

        {/* Book cover image */}
        <div className="mb-8 mt-4 w-full max-w-sm mx-auto">
          <BookCoverImage
            isGenerating={isGenerating}
            generateError={error || ""}
            childProfile={childProfile}
            generatedImages={generatedImageUrls}
            selectedImageIndex={selectedImageIndex}
          />

          {/* Image selection thumbnails */}
          {generatedImageUrls.length > 1 && (
            <ImageSelector
              generatedImages={generatedImageUrls}
              selectedImageIndex={selectedImageIndex}
              onSelect={handleImageSelect}
            />
          )}
        </div>

        {/* Action buttons */}
        <ActionButtons
          isGenerating={isGenerating}
          onBack={onBack}
          onRegenerate={handleGenerateImage}
          onApprove={handleApprove}
          hasGeneratedImages={generatedImageUrls.length > 0}
        />
      </div>
    </div>
  );
};
