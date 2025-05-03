import { PredictionStatus } from "../enums/prediction.enum";
import { GeneratedPage } from "../models/order.model";
import { GeneratedPageMap, IntendedPage } from "../store/editor/editor.types";

export const formatPagesFromGeneratedPagesMap = (
  generatedPagesMap: GeneratedPageMap
): Omit<GeneratedPage, "imagePrompt">[] => {
  return Object.values(generatedPagesMap).map((page, index) => ({
    pageNumber: index,
    text: page.text,
    imageUrl: page.selectedBookImage,
    candidateImages: page.candidateImages,
  }));
};

export const isPageProcessing = (page: IntendedPage) => {
  return (
    !page.status ||
    page.status === PredictionStatus.PROCESSING ||
    page.status === PredictionStatus.PENDING ||
    page.status === PredictionStatus.STARTING
  );
};
