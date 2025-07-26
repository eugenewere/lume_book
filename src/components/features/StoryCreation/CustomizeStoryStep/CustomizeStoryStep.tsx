import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { ArrowLeft } from "lucide-react";
import { Button, H2 } from "../../../ui";
import { storiesApiService } from "../../../../services/http/stories.service";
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
import { ROUTES } from "../../../../constants/app.constants";
import { useGenerationLimit } from "../../../../hooks/useGenerationLimit";
import { BookCreationStepEnum } from "../../../../enums/bookCreationFlow.enum";

const COVER_PAGE_INDEX = 0;

export const CustomizeStoryStep: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const childProfile = useSelector(flowsSelectors.childProfile);
  const selectedStoryId = useSelector(flowsSelectors.selectedStoryId);
  const selectedPricingTier = useSelector(flowsSelectors.selectedPricingTier);
  const requiresPickup = useSelector(flowsSelectors.requiresPickup);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isStarting, setIsStarting] = useState(false);

  const { limitStatus, canGenerate, updateLimitStatus, formatResetTime } =
    useGenerationLimit();

  const {
    generatedPagesMap,
    error: errorSocketImage,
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
  }, [childProfile, selectedStoryId, canGenerate, updateLimitStatus]);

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

    if (errorSocketImage) return false;

    return isStarting || page?.status === PredictionStatus.PROCESSING;
  }, [isStarting, generatedPagesMap, errorSocketImage]);

  const showRegenerateButton = useMemo(() => {
    const page = generatedPagesMap[COVER_PAGE_INDEX];
    return (
      page?.status === PredictionStatus.FAILED ||
      coverImageOptionUrls.length > 0
    );
  }, [generatedPagesMap, coverImageOptionUrls]);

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
        BookCreationStepEnum.CHOOSING_PRICING_TIER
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
          requiresPickup: requiresPickup,
        })
      )
    ).payload as ApiResponse<CreatePreOrderResponse>;

    if (!createPreOrderResponse.isSucceeded || !createPreOrderResponse.data)
      return;

    navigate(`${ROUTES.EDITOR_PREVIEW}/${createPreOrderResponse.data._id}`);
    dispatch(flowsActions.resetBookCreation());
  }, [
    childProfile,
    selectedStoryId,
    selectedImageUrl,
    selectedPricingTier,
    requiresPickup,
  ]);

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

      {errorSocketImage && <ErrorMessage message={errorSocketImage} />}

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
            generateError={errorSocketImage || ""}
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
          hasGeneratedImages={showRegenerateButton}
          canGenerate={canGenerate}
          limitStatus={limitStatus}
          formatResetTime={formatResetTime}
        />
      </div>
    </div>
  );
};
