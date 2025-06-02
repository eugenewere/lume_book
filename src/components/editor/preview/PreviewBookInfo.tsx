import React from "react";
import { useSelector } from "react-redux";
import { BookInfoDisplay } from "../common/BookInfoDisplay";
import { PreviewModeBanner } from "./PreviewModeBanner";
import { useBookMetadata } from "../../../hooks/useBookMetadata";
import { editorSelectors } from "../../../store/editor/editor.selectors";

export const PreviewBookInfo: React.FC = () => {
  const {
    bookTitle,
    childName,
    displayImageUrl,
    childImageUrl,
    childAge,
    totalPages,
  } = useBookMetadata();
  const isPreviewMode = useSelector(editorSelectors.isPreviewMode);

  return (
    <BookInfoDisplay
      bookTitle={bookTitle}
      childName={childName}
      displayImageUrl={displayImageUrl}
      childImageUrl={childImageUrl}
      totalPages={totalPages}
      childAge={childAge}
    >
      {isPreviewMode && <PreviewModeBanner />}
    </BookInfoDisplay>
  );
};
