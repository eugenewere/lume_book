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
}

interface ReceivedSocketData {
  message: string;
  status: PredictionStatus;
  candidateImages: string[];
  pageNumber: number;
  text: string[];
  imagePrompt: string;
  isLastPage: boolean;
}

export const useSocketImage = ({
  type = "cover",
}: UseSocketImageProps = {}) => {
  const dispatch = useAppDispatch();
  const generatedPagesMap = useSelector(editorSelectors.generatedPagesMap);
  const [error, setError] = useState<string | null>(null);
  const [socketMessage, setSocketMessage] = useState<string | null>(null);

  useEffect(() => {
    // Reset generation status when component mounts
    dispatch(
      editorActions.setGenerationStatus({
        isGenerating: false,
        isGenerationComplete: false,
      })
    );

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

  const onGeneratedImageOptions = useCallback((data: ReceivedSocketData) => {
    if (data.pageNumber === undefined) return;

    dispatch(
      editorActions.updateGeneratedPage({
        pageNumber: data.pageNumber!,
        intendedPage: {
          ...data,
          imageUrl: data.candidateImages[0],
        },
      })
    );
  }, []);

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
    (data: ReceivedSocketData) => {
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
        default:
          console.warn(`Unhandled prediction status: ${data.status}`);
      }
    },
    [onGeneratedImageOptions]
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
