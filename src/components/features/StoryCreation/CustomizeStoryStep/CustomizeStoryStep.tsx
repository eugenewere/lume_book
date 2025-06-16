import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { BookCreationStep } from "../StoryCreationFlow";
import { ArrowLeft } from "lucide-react";
import { Button, H2 } from "../../../ui";
import { storiesApiService } from "../../../../services/http/stories.service";
import { authSelectors } from "../../../../store/auth/auth.selectors";
import { AuthRequiredComponent } from "../AuthRequiredComponent";
import { editorActions } from "../../../../store/editor/editor.actions";
import { useAppDispatch } from "../../../../store";
import { flowsActions } from "../../../../store/flows/flows.actions";
import { useNavigate } from "react-router-dom";
import { flowsSelectors } from "../../../../store/flows/flows.selectors";
import { useSocketImage } from "../../../../hooks/useSocketImage";
import { PredictionStatus } from "../../../../enums/prediction.enum";
import {
  ChildProfileHeader,
  ErrorMessage,
  BookCoverImage,
  ImageSelector,
  ActionButtons,
} from "./";
import { ApiResponse } from "../../../../types/api-base";
import { CreatePreOrderResponse } from "../../../../types/orders/createPreOrder.type";
import { ROUTES } from "../../../../constants/app";
import { useGenerationLimit } from "../../../../hooks/useGenerationLimit";

const COVER_PAGE_INDEX = 0;

interface CustomizeStoryStepProps {}

export const CustomizeStoryStep: React.FC<CustomizeStoryStepProps> = ({}) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const childProfile = useSelector(flowsSelectors.childProfile);
  const selectedStoryId = useSelector(flowsSelectors.selectedStoryId);
  const isAuthenticated = useSelector(authSelectors.selectIsAuthenticated);
  const selectedPricingTier = useSelector(flowsSelectors.selectedPricingTier);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isStarting, setIsStarting] = useState(false);

  const { limitStatus, canGenerate, updateLimitStatus, formatResetTime } =
    useGenerationLimit();

  const {
    generatedPagesMap,
    error,
    selectImageFromImageOptions,
    getSelectedImageByPageNumber,
    getCandidateImagesByPageNumber,
    socketMessage,
  } = useSocketImage();

  useEffect(() => {
    if (!generatedPagesMap[COVER_PAGE_INDEX]) return;

    const selectedCandidateImageIndex = generatedPagesMap[
      COVER_PAGE_INDEX
    ]?.candidateImages.findIndex(
      (image) => image === generatedPagesMap[COVER_PAGE_INDEX]?.imageUrl
    );
    setSelectedImageIndex(selectedCandidateImageIndex);
  }, [generatedPagesMap[COVER_PAGE_INDEX]?.candidateImages]);

  useEffect(() => {
    const status = generatedPagesMap[COVER_PAGE_INDEX]?.status;
    if (
      status === PredictionStatus.SUCCEEDED ||
      status === PredictionStatus.FAILED
    ) {
      setIsStarting(false);
    }
  }, [generatedPagesMap[COVER_PAGE_INDEX]?.status]);

  const handleGenerateImage = useCallback(async () => {
    if (!selectedStoryId || !childProfile) {
      return;
    }

    if (!isAuthenticated) {
      return;
    }

    if (!canGenerate) {
      return;
    }

    try {
      const response = await storiesApiService.generateStoryCover({
        storyId: selectedStoryId.toString(),
        profileInfo: childProfile,
      });

      if (!response.isSucceeded || !response.data) {
        setIsStarting(false);

        // Check if error is due to generation limit
        if (response.error?.message?.includes("generation limit")) {
          // The error middleware should have included the limit status
          const errorData = response.error as any;
          if (errorData.generationLimit) {
            updateLimitStatus(errorData.generationLimit);
          }
        }
        return;
      }

      // Update limit status from response
      if (response.data.generationLimit) {
        updateLimitStatus(response.data.generationLimit);
      }

      setIsStarting(true);
      dispatch(
        flowsActions.setBookCreationChildProfile(response.data.profileInfo)
      );
    } catch (error) {
      setIsStarting(false);
      console.error("Error generating cover:", error);
      return;
    }
  }, [
    childProfile,
    selectedStoryId,
    isAuthenticated,
    canGenerate,
    updateLimitStatus,
  ]);

  // Clear existing images and regenerate cover when story changes
  useEffect(() => {
    if (selectedStoryId) {
      // Clear all existing generated images when story changes
      dispatch(editorActions.clearState());
      handleGenerateImage();
    }
  }, [selectedStoryId]);

  const coverImageOptionUrls = useMemo(() => {
    return getCandidateImagesByPageNumber(COVER_PAGE_INDEX) || [];
  }, [getCandidateImagesByPageNumber]);

  const selectedImageUrl = useMemo(() => {
    return getSelectedImageByPageNumber(COVER_PAGE_INDEX);
  }, [getSelectedImageByPageNumber]);

  const isGenerating = useMemo(() => {
    const page = generatedPagesMap[COVER_PAGE_INDEX];
    return isStarting || page?.status === PredictionStatus.PROCESSING;
  }, [isStarting, generatedPagesMap]);

  const handleImageSelect = useCallback(
    (index: number) => {
      setSelectedImageIndex(index);
      selectImageFromImageOptions(COVER_PAGE_INDEX, index);
    },
    [selectImageFromImageOptions]
  );

  const onBack = useCallback(() => {
    dispatch(
      flowsActions.setBookCreationFlowStep(
        BookCreationStep.CHOOSING_PRICING_TIER
      )
    );
  }, []);

  const handleApprove = useCallback(async () => {
    if (!childProfile || !selectedStoryId || !selectedPricingTier) return;

    const createPreOrderResponse = (
      await dispatch(
        editorActions.createPreOrderThunk({
          childProfile,
          storyId: selectedStoryId,
          coverImageUrl: selectedImageUrl!,
          pricingTierType: selectedPricingTier.type,
        })
      )
    ).payload as ApiResponse<CreatePreOrderResponse>;

    if (!createPreOrderResponse.isSucceeded || !createPreOrderResponse.data)
      return;

    navigate(`${ROUTES.EDITOR_PREVIEW}/${createPreOrderResponse.data._id}`);
    dispatch(flowsActions.resetBookCreation());
  }, [childProfile, selectedStoryId, selectedImageUrl, selectedPricingTier]);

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
          <Button
            onClick={onBack}
            variant="ghost"
            size="sm"
            isRound
            leftIcon={<ArrowLeft size={20} />}
            className="mr-3 bg-white/10 hover:bg-white/20 text-white"
            aria-label="Go back"
            disabled={isGenerating}
          />
        )}
        <H2 size="2xl" weight="bold" variant="default" className="text-white">
          {childProfile?.name}'s Book Preview
        </H2>
      </div>

      {error && <ErrorMessage message={error} />}

      <div className="flex flex-col items-center">
        {childProfile && (
          <ChildProfileHeader
            childProfile={childProfile}
            uploadedImageSrc={childProfile.originalChildImageUrl}
          />
        )}

        {socketMessage && (
          <div className="mb-4 p-3 bg-white/10 border border-white/20 rounded-md text-white/80 text-sm font-medium flex items-center">
            <div className="mr-2 h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></div>
            {socketMessage}
          </div>
        )}

        {/* Book cover image */}
        <div className="mb-8 mt-4 w-full max-w-sm mx-auto">
          <BookCoverImage
            isGenerating={isGenerating}
            generateError={error || ""}
            childProfile={childProfile}
            generatedImages={coverImageOptionUrls}
            selectedImageUrl={selectedImageUrl}
          />

          {/* Image selection thumbnails */}
          {coverImageOptionUrls.length > 1 && (
            <ImageSelector
              generatedImages={coverImageOptionUrls}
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
          hasGeneratedImages={coverImageOptionUrls.length > 0}
          canGenerate={canGenerate}
          limitStatus={limitStatus}
          formatResetTime={formatResetTime}
        />
      </div>
    </div>
  );
};
