import React from "react";
import { BookCover } from "./BookCover";
import { ProfileImageOverlay } from "./ProfileImageOverlay";
import { Card, CardBody, H1, Paragraph, Span } from "../../ui";

interface BookInfoDisplayProps {
  bookTitle: string;
  childName: string;
  displayImageUrl: string;
  childImageUrl?: string;
  totalPages: number;
  childAge?: number;
  children?: React.ReactNode; // For additional content slots
}

export const BookInfoDisplay: React.FC<BookInfoDisplayProps> = ({
  bookTitle,
  childName,
  displayImageUrl,
  childImageUrl,
  totalPages,
  childAge,
  children,
}) => {
  return (
    <Card variant="elevated" className="mb-8">
      <CardBody className="p-6">
        <div className="flex flex-col md:flex-row gap-6 items-center justify-center">
          <div className="md:w-1/3 max-w-[250px] relative">
            <BookCover
              imageUrl={displayImageUrl}
              title={bookTitle}
              childName={childName}
            />

            {childImageUrl && (
              <ProfileImageOverlay childImageUrl={childImageUrl} />
            )}
          </div>

          <div className="md:w-2/3 max-w-xl">
            <div className="text-center md:text-left">
              <H1 size="xl" className="text-gray-800 dark:text-white mb-2">
                {bookTitle}
              </H1>
              <Paragraph className="text-gray-600 dark:text-gray-300 mb-4">
                A personalized adventure featuring {childName}
              </Paragraph>

              <div className="flex items-center justify-center md:justify-start text-gray-600 dark:text-gray-300 mb-4">
                <Span weight="medium">{totalPages} pages</Span>
                <Span className="mx-2">•</Span>
                <Span>Age: {childAge || "Unknown"}</Span>
              </div>

              {children}
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};
