import React from "react";
import { ChildProfile } from "../../../../types/child/child.types";
import { GeneratingLoader } from "./GeneratingLoader";

interface BookCoverImageProps {
  isGenerating: boolean;
  generateError: string | null;
  childProfile: ChildProfile | undefined;
  generatedImages: string[];
  selectedImageIndex: number;
}

export const BookCoverImage: React.FC<BookCoverImageProps> = ({
  isGenerating,
  generateError,
  childProfile,
  generatedImages,
  selectedImageIndex,
}) => {
  const renderContent = () => {
    if (isGenerating && !generateError) {
      return <GeneratingLoader childName={childProfile?.name} />;
    } else if (generatedImages.length > 0) {
      return (
        <img
          src={generatedImages[selectedImageIndex]}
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
      <div className="rounded-lg overflow-hidden border-4 border-amber-300/50 shadow-lg bg-white">
        {renderContent()}
      </div>
      <p className="text-center text-white mt-4 font-medium">
        {isGenerating && !generateError
          ? "Generating book covers..."
          : generatedImages.length > 0
          ? "Book Cover Preview"
          : "Ready to generate cover"}
      </p>
    </>
  );
};
