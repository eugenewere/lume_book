import React from "react";

interface GenerationStatusProps {
  isGenerating: boolean;
  isGenerationComplete: boolean;
  type: string;
}

export const GenerationStatus: React.FC<GenerationStatusProps> = ({
  isGenerating,
  isGenerationComplete,
  type,
}) => {
  if (isGenerating && !isGenerationComplete) {
    return (
      <div className="mb-4 p-4 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 rounded-md shadow-sm transition-all duration-300">
        <p className="text-center font-medium flex items-center justify-center">
          <svg
            className="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-600 dark:text-blue-300"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          Creating your {type} story... Please wait
        </p>
      </div>
    );
  }

  if (isGenerationComplete) {
    return (
      <div className="mb-4 p-4 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 rounded-md shadow-sm transition-all duration-300">
        <p className="text-center font-medium flex items-center justify-center">
          <svg
            className="-ml-1 mr-3 h-5 w-5 text-green-600 dark:text-green-300"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
          Story generation complete!
        </p>
      </div>
    );
  }

  return null;
};
