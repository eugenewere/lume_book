import React from "react";
import { Button } from "../../../../components/ui";
import { ChevronLeft } from "lucide-react";

interface HeaderProps {
  showBackButton: boolean;
  onBackClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  showBackButton,
  onBackClick,
}) => {
  return (
    <div className="flex items-center justify-between py-4 px-6 border-b border-gray-700 w-full">
      {showBackButton && (
        <Button
          onClick={onBackClick}
          variant="ghost"
          colorScheme="secondary"
          size="sm"
          leftIcon={<ChevronLeft size={20} />}
          aria-label="Go back"
        >
          Back
        </Button>
      )}
      <h1 className="text-xl font-medium text-white">Upload Photo</h1>
      <div className="w-16"></div> {/* Spacer for balance */}
    </div>
  );
};
