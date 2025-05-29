import React from "react";
import { Check } from "lucide-react";
import { Button } from "../../../../components/ui";

interface ImageSelectorProps {
  generatedImages: string[];
  selectedImageIndex: number;
  onSelect: (index: number) => void;
}

export const ImageSelector: React.FC<ImageSelectorProps> = ({
  generatedImages,
  selectedImageIndex,
  onSelect,
}) => {
  return (
    <div className="flex justify-center gap-3 mt-4">
      {generatedImages.map((image, index) => (
        <Button
          key={index}
          onClick={() => onSelect(index)}
          variant="ghost"
          className={`relative rounded-md overflow-hidden h-16 w-12 border-2 transition-all p-0 ${
            selectedImageIndex === index
              ? "border-amber-400 scale-110"
              : "border-slate-600 opacity-70"
          }`}
        >
          <img
            src={image}
            alt={`Cover option ${index + 1}`}
            className="h-full w-full object-cover"
          />
          {selectedImageIndex === index && (
            <div className="absolute bottom-0 right-0 bg-amber-500 rounded-tl-md p-0.5">
              <Check size={10} className="text-white" />
            </div>
          )}
        </Button>
      ))}
    </div>
  );
};
