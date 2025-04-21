import React from "react";

interface StoryProgressTrackerProps {
  currentPage: number;
  totalPages: number;
  message: string;
}

export const StoryProgressTracker: React.FC<StoryProgressTrackerProps> = ({
  currentPage,
  totalPages,
  message,
}) => {
  // Ensure we have valid numbers to prevent NaN or division by zero
  const validCurrentPage = Math.max(0, currentPage);
  const validTotalPages = Math.max(1, totalPages);
  const progressPercentage = Math.min(
    100,
    Math.floor((validCurrentPage / validTotalPages) * 100)
  );

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
        <span>
          Page {validCurrentPage} of {validTotalPages}
        </span>
        <span>{progressPercentage}%</span>
      </div>

      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mb-4">
        <div
          className="bg-primary-600 h-2.5 rounded-full transition-all duration-500"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

      <p className="text-gray-600 dark:text-gray-300 text-center">
        {message || "Generating your story..."}
      </p>
    </div>
  );
};
