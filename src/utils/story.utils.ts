import { PredictionStatus } from "../enums/prediction.enum";
import { GeneratedPage } from "../models/order.model";
import { GeneratedPageMap } from "../store/editor/editor.types";
import { Order } from "../models/order.model";
import { GeneratedSocketPage } from "../hooks/useSocketImage";

export const formatPagesFromGeneratedPagesMap = (
  generatedPagesMap: GeneratedPageMap
): Omit<GeneratedPage, "imagePrompt">[] => {
  return Object.values(generatedPagesMap).map((page, index) => ({
    ...page,
    pageNumber: index,
  }));
};

export const isPageProcessing = (page: GeneratedSocketPage) => {
  return (
    !page.status ||
    page.status === PredictionStatus.PROCESSING ||
    page.status === PredictionStatus.PENDING ||
    page.status === PredictionStatus.STARTING
  );
};

export const formatGeneratedPageToSocketPage = (
  page: GeneratedPage,
  totalPageCount: number,
  message: string = "Page loaded successfully",
  status: PredictionStatus = PredictionStatus.SUCCEEDED
): GeneratedSocketPage => {
  return {
    ...page,
    message,
    status,
  };
};

export const isFullStoryGenerationComplete = (
  generatedPagesMap: GeneratedPageMap,
  totalPageCount: number
): boolean => {
  const pages = Object.values(generatedPagesMap);
  // Filter out cover page (pageNumber: 0) for completion check
  const contentPages = pages.filter((page) => page.pageNumber !== 0);
  const expectedContentPageCount = totalPageCount - 1; // Exclude cover page from total

  if (contentPages.length < expectedContentPageCount) return false;

  if (contentPages.some(isPageProcessing)) return false;

  return true;
};

export const isPreviewModeGenerationComplete = (
  generatedPagesMap: GeneratedPageMap
): boolean => {
  const pages = Object.values(generatedPagesMap);

  if (pages.length === 0) return false;

  if (pages.some(isPageProcessing)) return false;

  return true;
};
