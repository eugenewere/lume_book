import React from "react";
import { RefreshCw } from "lucide-react";
import { Button, GenerationLimitBadge } from "../../../../components/ui";
import { GenerationLimitStatus } from "../../../../types/stories/generateStoryCover.type";

interface ActionButtonsProps {
  isGenerating: boolean;
  hasGeneratedImages: boolean;
  onBack: () => void;
  onRegenerate: () => void;
  onApprove: () => void;
  canGenerate?: boolean;
  limitStatus?: GenerationLimitStatus | null;
  formatResetTime?: (resetTime: string) => string;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  isGenerating,
  hasGeneratedImages,
  onBack,
  onRegenerate,
  onApprove,
  canGenerate = true,
  limitStatus,
  formatResetTime,
}) => {
  return (
    <div className="flex flex-col items-center gap-4 mt-6">
      {/* Generation limit badge */}
      {limitStatus && formatResetTime && (
        <GenerationLimitBadge
          limitStatus={limitStatus}
          formatResetTime={formatResetTime}
          className="mb-2"
        />
      )}

      {/* Action buttons */}
      <div className="flex gap-4 justify-center">
        {hasGeneratedImages ? (
          <>
            <Button
              variant="outline"
              colorScheme="primary"
              onClick={onRegenerate}
              disabled={isGenerating || !canGenerate}
              className="min-w-32 text-sm md:text-base"
              isLoading={isGenerating}
              leftIcon={!isGenerating ? <RefreshCw size={16} /> : undefined}
              title={
                !canGenerate ? "Daily generation limit reached" : undefined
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
            disabled={isGenerating || !canGenerate}
            className="min-w-32 bg-gradient-to-r from-amber-500 to-amber-600 text-sm md:text-base"
            isLoading={isGenerating}
            title={!canGenerate ? "Daily generation limit reached" : undefined}
          >
            {isGenerating ? "Generating..." : "Generate Image"}
          </Button>
        )}
      </div>
    </div>
  );
};
