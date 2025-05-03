import { useMemo } from "react";
import { Check } from "lucide-react";

interface EditorCandidateImagesProps {
  candidateImages: string[];
  selectedImage: string;
  onSelectImage: (image: string) => void;
  className?: string;
}

export const EditorCandidateImages = ({
  candidateImages,
  selectedImage,
  onSelectImage,
  className = "",
}: EditorCandidateImagesProps) => {
  const hasMultipleImages = useMemo(
    () => candidateImages.length > 1,
    [candidateImages]
  );

  if (!hasMultipleImages) {
    return null;
  }

  return (
    <div className={`${className}`}>
      <div className="text-[10px] font-medium text-gray-700 dark:text-gray-300 mb-0.5">
        Alternative images
      </div>
      <div className="grid grid-cols-5 gap-1">
        {candidateImages.map((image, index) => {
          const isSelected = image === selectedImage;
          return (
            <button
              key={`${image}-${index}`}
              onClick={() => onSelectImage(image)}
              className={`
                relative aspect-square rounded-sm overflow-hidden border 
                ${
                  isSelected
                    ? "border-primary-500 ring-1 ring-primary-300 dark:ring-primary-700"
                    : "border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600"
                }
                transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-primary-300 dark:focus:ring-primary-700
              `}
              aria-label={`Select image option ${index + 1}${
                isSelected ? " (currently selected)" : ""
              }`}
            >
              <img
                src={image}
                alt={`Image option ${index + 1}`}
                className="w-full h-full object-cover"
              />
              {isSelected && (
                <div className="absolute inset-0 bg-primary-500/10 flex items-center justify-center">
                  <div className="bg-primary-500 text-white p-px rounded-full">
                    <Check className="h-2 w-2" />
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
