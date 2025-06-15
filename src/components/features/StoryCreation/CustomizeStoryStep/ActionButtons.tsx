import React from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "../../../../components/ui";

interface ActionButtonsProps {
  isGenerating: boolean;
  hasGeneratedImages: boolean;
  onBack: () => void;
  onRegenerate: () => void;
  onApprove: () => void;
  regenerationCount?: number;
  regenerationLimit?: number;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  isGenerating,
  hasGeneratedImages,
  onBack,
  onRegenerate,
  onApprove,
  regenerationCount = 0,
  regenerationLimit = 10,
}) => {
  const remainingRegenerations = regenerationLimit - regenerationCount;
  const canRegenerate = remainingRegenerations > 0;

  return (
    <div className="flex flex-col items-center gap-4">
      {hasGeneratedImages && regenerationCount > 0 && (
        <p className="text-sm text-gray-600">
          {canRegenerate
            ? `${remainingRegenerations} regeneration${
                remainingRegenerations === 1 ? "" : "s"
              } remaining`
            : "Regeneration limit reached"}
        </p>
      )}
      <div className="flex gap-4 justify-center">
        {hasGeneratedImages ? (
          <>
            <Button
              variant="outline"
              colorScheme="primary"
              onClick={onRegenerate}
              disabled={isGenerating || !canRegenerate}
              className="min-w-32 text-sm md:text-base"
              isLoading={isGenerating}
              leftIcon={!isGenerating ? <RefreshCw size={16} /> : undefined}
              title={
                !canRegenerate
                  ? "You've reached the regeneration limit"
                  : undefined
              }
            >
              {isGenerating ? "Generating..." : "Regenerate"}
            </Button>
            <Button
              variant="solid"
              colorScheme="warning"
              onClick={onApprove}
              disabled={isGenerating}
              className="min-w-32 bg-gradient-to-r from-amber-500 to-amber-600 text-sm md:text-base"
            >
              Approve Image
            </Button>
          </>
        ) : (
          <Button
            variant="solid"
            colorScheme="warning"
            onClick={onRegenerate}
            disabled={isGenerating}
            className="min-w-32 bg-gradient-to-r from-amber-500 to-amber-600 text-sm md:text-base"
            isLoading={isGenerating}
          >
            {isGenerating ? "Generating..." : "Generate Image"}
          </Button>
        )}
      </div>
    </div>
  );
};
