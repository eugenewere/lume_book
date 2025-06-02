import React from "react";
import { BookInfoDisplay } from "../common/BookInfoDisplay";
import { CompleteOrderButton } from "../utils";
import { useBookMetadata } from "../../../hooks/useBookMetadata";

export const EditBookInfo: React.FC = () => {
  const {
    bookTitle,
    childName,
    displayImageUrl,
    childImageUrl,
    childAge,
    totalPages,
  } = useBookMetadata();

  return (
    <BookInfoDisplay
      bookTitle={bookTitle}
      childName={childName}
      displayImageUrl={displayImageUrl}
      childImageUrl={childImageUrl}
      totalPages={totalPages}
      childAge={childAge}
    >
      <div className="flex flex-wrap gap-3 mt-4 justify-center md:justify-start">
        <CompleteOrderButton />
      </div>
    </BookInfoDisplay>
  );
};
