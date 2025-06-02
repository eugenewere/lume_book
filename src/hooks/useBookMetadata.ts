import { useSelector } from "react-redux";
import { editorSelectors } from "../store/editor/editor.selectors";
import { GeneratedPage } from "../models/order.model";

export const useBookMetadata = () => {
  const order = useSelector(editorSelectors.order);
  const generatedCoverImage = useSelector(editorSelectors.coverImage);

  const bookTitle = order?.storyDetails?.title || "Adventure Book";
  const childName = order?.profileInfo?.name || "Child";
  const displayImageUrl =
    order?.storyDetails?.pages?.[0]?.imageUrl || generatedCoverImage || "";
  const childImageUrl = order?.profileInfo?.originalChildImageUrl;
  const childAge = order?.profileInfo?.age;

  // Get content pages
  const storyPages = order?.storyDetails?.pages || [];
  const contentPages = storyPages.filter(
    (page: GeneratedPage) => page.pageNumber !== 0
  );
  const totalPages = contentPages.length;

  return {
    bookTitle,
    childName,
    displayImageUrl,
    childImageUrl,
    childAge,
    totalPages,
    order,
  };
};
