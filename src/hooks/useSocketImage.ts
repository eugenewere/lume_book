import { useState, useEffect, useCallback } from "react";
import replicateSocketService from "../socketIO/replicate.socket.service";
import { PredictionStatus } from "../enums/prediction.enum";

type ImageType = "cover" | "page";

interface UseSocketImageOptions {
  type?: ImageType;
}

interface ImageData {
  generatedImageUrls: string[];
  status?: PredictionStatus;
  pageNumber: number;
  message?: string;
}

interface UseSocketImageResult {
  imageMap: Record<number, string[]>;
  status: PredictionStatus;
  error: string | null;
  reset: () => void;
  getImagesByIndex: (index: number) => string[] | undefined;
}

export const useSocketImage = ({
  type = "cover",
}: UseSocketImageOptions = {}): UseSocketImageResult => {
  const [imageMap, setImageMap] = useState<Record<number, string[]>>({});
  const [status, setStatus] = useState<PredictionStatus>(
    PredictionStatus.PENDING
  );
  const [error, setError] = useState<string | null>(null);

  const handleImageGenerated = useCallback(
    (data: ImageData) => {
      if (data.status === PredictionStatus.SUCCEEDED) {
        setImageMap((prevMap) => {
          const newMap = { ...prevMap };

          newMap[data.pageNumber] = [...data.generatedImageUrls];
          return newMap;
        });

        setStatus(data.status);
        setError(null);
      } else {
        handleImageError(error);
      }
    },
    [type]
  );

  const handleImageError = useCallback((error: any) => {
    setStatus(PredictionStatus.FAILED);
    setError(error?.message || "An unknown error occurred");
  }, []);

  useEffect(() => {
    if (type === "cover") {
      replicateSocketService.generateCoverImage(handleImageGenerated);
    } else if (type === "page") {
      // Register page image events when implemented
    }

    return () => {
      if (type === "cover") {
        replicateSocketService.removeCoverImageListener(handleImageGenerated);
      } else if (type === "page") {
        // Unregister page image events when implemented
      }
    };
  }, [type, handleImageGenerated, handleImageError]);

  // Utility function to get images by index
  const getImagesByIndex = useCallback(
    (index: number) => {
      return imageMap[index];
    },
    [imageMap]
  );

  // Reset function to clear state
  const reset = useCallback(() => {
    setImageMap({});
    setStatus(PredictionStatus.PENDING);
    setError(null);
  }, []);

  return {
    imageMap,
    status,
    error,
    reset,
    getImagesByIndex,
  };
};
