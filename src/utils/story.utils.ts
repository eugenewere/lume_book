import { PredictionStatus } from "../enums/prediction.enum";
import { GeneratedPage } from "../models/order.model";
import { GeneratedPageMap } from "../store/editor/editor.types";
import { Order } from "../models/order.model";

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

/**
 * Determines if the full story generation is complete based on order data
 */
export const isFullStoryGenerationComplete = (
  order: Order | undefined
): boolean => {
  if (!order) return false;

  const { storyDetails } = order;
  const { pages, totalPageCount, previewMode } = storyDetails;

  // If in preview mode, generation is not complete for full story
  if (previewMode) return false;

  // Check if we have all expected pages
  if (pages.length < totalPageCount) return false;

  // Check if all pages have succeeded status
  const allPagesSucceeded = pages.every(
    (page) =>
      page.status === undefined || page.status === PredictionStatus.SUCCEEDED
  );

  return allPagesSucceeded;
};
