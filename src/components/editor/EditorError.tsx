import React from "react";
import { useNavigate } from "react-router-dom";

interface EditorErrorProps {
  errorMessage: string;
}

export const EditorError: React.FC<EditorErrorProps> = ({ errorMessage }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-blue-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center min-h-[calc(100vh-10rem)]">
        <div className="text-center bg-red-50 dark:bg-red-900/20 p-8 rounded-lg shadow-md max-w-md">
          <h2 className="text-xl font-semibold text-red-700 dark:text-red-400 mb-2">
            Something went wrong
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            {errorMessage}
          </p>
          <button
            onClick={() => navigate("/")}
            className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md transition-colors"
          >
            Return Home
          </button>
        </div>
      </div>
    </div>
  );
};
