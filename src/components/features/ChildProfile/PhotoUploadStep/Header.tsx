import React from "react";
import { Button, Heading } from "../../../ui";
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
          className="text-xs sm:text-sm"
        >
          Back
        </Button>
      )}
      <Heading as="h1" size="md" className="text-base sm:text-xl">
        Upload Photo
      </Heading>
      <div className="w-16"></div> {/* Spacer for balance */}
    </div>
  );
};
