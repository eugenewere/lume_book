import { useMemo } from "react";
import { Check } from "lucide-react";
import { Button } from "../../ui";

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
            <Button
              key={`${image}-${index}`}
              onClick={() => onSelectImage(image)}
              variant="ghost"
              size="xs"
              className={`
                relative aspect-square p-0 h-auto overflow-hidden
                ${
                  isSelected
                    ? "ring-2 ring-primary-500"
                    : "hover:ring-1 hover:ring-primary-300"
                }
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
            </Button>
          );
        })}
      </div>
    </div>
  );
};
