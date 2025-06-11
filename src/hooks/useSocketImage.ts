import replicateSocketService from "../socketIO/replicate.socket.service";
import { useState, useEffect, useCallback } from "react";
import { PredictionStatus } from "../enums/prediction.enum";
import { useSelector } from "react-redux";
import { editorSelectors } from "../store/editor/editor.selectors";
import { useAppDispatch } from "../store";
import { editorActions } from "../store/editor/editor.actions";

type ImageType = "cover" | "partial" | "full";

interface UseSocketImageProps {
  type?: ImageType;
  onGeneratedImage?: (data: GeneratedSocketPage) => void;
}

export interface GeneratedSocketPage {
  message: string;
  status: PredictionStatus;
  candidateImages: string[];
  pageNumber: number;
  text: string[];
  imagePrompt: string;
  imageUrl: string;
}

export const useSocketImage = ({
  type = "cover",
  onGeneratedImage,
}: UseSocketImageProps = {}) => {
  const dispatch = useAppDispatch();
  const generatedPagesMap = useSelector(editorSelectors.generatedPagesMap);
  const [error, setError] = useState<string | null>(null);
  const [socketMessage, setSocketMessage] = useState<string | null>(null);

  useEffect(() => {
    if (type === "cover") {
      replicateSocketService.generateCoverImage(handleImageGenerated);
    } else if (type === "partial") {
      replicateSocketService.generatePartialImage(handleImageGenerated);
    } else if (type === "full") {
      replicateSocketService.generateFullImage(handleImageGenerated);
    }

    return () => {
      if (type === "cover") {
        replicateSocketService.removeCoverImageListener(handleImageGenerated);
      } else if (type === "partial") {
        replicateSocketService.removePartialImageListener(handleImageGenerated);
      } else if (type === "full") {
        replicateSocketService.removeFullImageListener(handleImageGenerated);
      }
    };
  }, []);

  const handleCoverUpdateGeneratedImages = useCallback(
    (data: GeneratedSocketPage) => {
      dispatch(
        editorActions.updateCoverGeneratedPage({
          pageNumber: data.pageNumber,
          intendedPage: {
            ...data,
            imageUrl: data.candidateImages[0],
          },
        })
      );
    },
    []
  );

  const onGeneratedImageOptions = useCallback(
    (data: GeneratedSocketPage) => {
      if (data.pageNumber === undefined) return;

      const dataWithSelectedImage = {
        ...data,
        imageUrl: data.candidateImages[0],
      };

      onGeneratedImage && onGeneratedImage(dataWithSelectedImage);

      if (type === "cover") {
        handleCoverUpdateGeneratedImages(dataWithSelectedImage);
        return;
      }

      dispatch(
        editorActions.updateGeneratedPage({
          pageNumber: data.pageNumber!,
          intendedPage: {
            ...dataWithSelectedImage,
          },
        })
      );
    },
    [
      handleCoverUpdateGeneratedImages,
      type,
      generatedPagesMap,
      onGeneratedImage,
    ]
  );

  const updatePageStatus = useCallback(
    (pageNumber: number, status: PredictionStatus) => {
      dispatch(
        editorActions.updatePageStatus({
          pageNumber,
          status,
        })
      );
    },
    []
  );

  const handleImageGenerated = useCallback(
    (data: GeneratedSocketPage) => {
      switch (data.status) {
        case PredictionStatus.SUCCEEDED:
          onGeneratedImageOptions(data);
          setSocketMessage(data.message);
          break;
        case PredictionStatus.PROCESSING:
          onGeneratedImageOptions(data);
          setSocketMessage(data.message);
          break;
        case PredictionStatus.FAILED:
          updatePageStatus(data.pageNumber!, data.status);
          setError(data.message || "An unknown error occurred");
          break;
        case PredictionStatus.PENDING:
          break;
      }
    },
    [onGeneratedImageOptions, updatePageStatus]
  );

  const selectImageFromImageOptions = useCallback(
    (pageNumber: number, selectedImageIndex: number) => {
      dispatch(
        editorActions.updateGeneratePagesSelectedImage({
          pageNumber,
          candidateImageIndex: selectedImageIndex,
        })
      );
    },
    []
  );

  const getSelectedImageByPageNumber = useCallback(
    (pageNumber: number): string | undefined => {
      return generatedPagesMap[pageNumber]?.imageUrl;
    },
    [generatedPagesMap]
  );

  const getCandidateImagesByPageNumber = useCallback(
    (pageNumber: number): string[] | undefined => {
      return generatedPagesMap[pageNumber]?.candidateImages;
    },
    [generatedPagesMap]
  );

  const reset = useCallback(() => {
    dispatch(editorActions.clearState());
    setError(null);
  }, []);

  return {
    generatedPagesMap,
    error,
    reset,
    getSelectedImageByPageNumber,
    getCandidateImagesByPageNumber,
    selectImageFromImageOptions,
    socketMessage,
  };
};
