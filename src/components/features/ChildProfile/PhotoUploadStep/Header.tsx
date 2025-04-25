import React from "react";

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
        <button
          onClick={onBackClick}
          className="flex items-center text-gray-400 hover:text-white"
          aria-label="Go back"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back
        </button>
      )}
      <h1 className="text-xl font-medium text-white">Upload Photo</h1>
      <div className="w-16"></div> {/* Spacer for balance */}
    </div>
  );
};
