import React from "react";
import { Card } from "../../../../components/ui";
import { ChildProfile } from "../../../../types/child/child.types";
import { GeneratingLoader } from "./GeneratingLoader";

interface BookCoverImageProps {
  isGenerating: boolean;
  generateError: string | null;
  childProfile: ChildProfile | undefined;
  generatedImages: string[];
  selectedImageUrl?: string;
  regenerationCount?: number;
  regenerationLimit?: number;
}

export const BookCoverImage: React.FC<BookCoverImageProps> = ({
  isGenerating,
  generateError,
  childProfile,
  generatedImages,
  selectedImageUrl,
  regenerationCount = 0,
  regenerationLimit = 10,
}) => {
  const renderContent = () => {
    if (isGenerating && !generateError) {
      return <GeneratingLoader childName={childProfile?.name} />;
    } else if (generatedImages.length > 0) {
      return (
        <img
          src={selectedImageUrl}
          alt={`${childProfile?.name}'s book cover`}
          className="w-full aspect-[4/5] object-cover"
        />
      );
    } else {
      return (
        <div className="aspect-[4/5] flex flex-col items-center justify-center bg-slate-700/40 p-8">
          <p className="text-center text-slate-300">
            {generateError
              ? "Failed to generate. Please try again."
              : `Click "Generate Image" to create a personalized book cover for ${childProfile?.name}.`}
          </p>
        </div>
      );
    }
  };

  return (
    <>
      <Card
        variant="elevated"
        padding="none"
        className="overflow-hidden border-4 border-amber-300/50 shadow-lg bg-white"
      >
        {renderContent()}
      </Card>
      <p className="text-center text-white mt-4 font-medium">
        {isGenerating && !generateError
          ? "Generating book covers..."
          : generatedImages.length > 0
          ? "Book Cover Preview"
          : "Ready to generate cover"}
      </p>
      {generatedImages.length > 0 && regenerationCount > 0 && (
        <p className="text-center text-amber-200 text-sm mt-1">
          Generation {regenerationCount} of {regenerationLimit}
        </p>
      )}
    </>
  );
};
