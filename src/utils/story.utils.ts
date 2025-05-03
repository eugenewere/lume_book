import { GeneratedPage } from "../models/order.model";
import { GeneratedPageMap } from "../store/editor/editor.types";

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
