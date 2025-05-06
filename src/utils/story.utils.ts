import { PredictionStatus } from "../enums/prediction.enum";
import { GeneratedPage } from "../models/order.model";
import { GeneratedPageMap } from "../store/editor/editor.types";

export const formatPagesFromGeneratedPagesMap = (
  generatedPagesMap: GeneratedPageMap
): Omit<GeneratedPage, "imagePrompt">[] => {
  return Object.values(generatedPagesMap).map((page, index) => ({
    ...page,
    pageNumber: index,
  }));
};

export const isPageProcessing = (page: GeneratedPage) => {
  return (
    !page.status ||
    page.status === PredictionStatus.PROCESSING ||
    page.status === PredictionStatus.PENDING ||
    page.status === PredictionStatus.STARTING
  );
};
