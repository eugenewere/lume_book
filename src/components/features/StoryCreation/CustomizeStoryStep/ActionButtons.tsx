import React from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "../../../../components/ui/Button";

interface ActionButtonsProps {
  isGenerating: boolean;
  hasGeneratedImages: boolean;
  onBack: () => void;
  onRegenerate: () => void;
  onApprove: () => void;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  isGenerating,
  hasGeneratedImages,
  onBack,
  onRegenerate,
  onApprove,
}) => {
  return (
    <div className="flex gap-4 justify-center mt-6">
      <Button
        variant="outline"
        onClick={onBack}
        disabled={isGenerating}
        className="min-w-32"
      >
        Back
      </Button>
      {hasGeneratedImages ? (
        <>
          <Button
            variant="secondary"
            onClick={onRegenerate}
            disabled={isGenerating}
            className="min-w-32"
            isLoading={isGenerating}
          >
            <RefreshCw size={16} className="mr-1" />
            {isGenerating ? "Generating..." : "Regenerate"}
          </Button>
          <Button
            variant="primary"
            onClick={onApprove}
            disabled={isGenerating}
            className="min-w-32 bg-gradient-to-r from-amber-500 to-amber-600"
          >
            Approve Image
          </Button>
        </>
      ) : (
        <Button
          variant="primary"
          onClick={onRegenerate}
          disabled={isGenerating}
          className="min-w-32 bg-gradient-to-r from-amber-500 to-amber-600"
          isLoading={isGenerating}
        >
          {isGenerating ? "Generating..." : "Generate Image"}
        </Button>
      )}
    </div>
  );
};
