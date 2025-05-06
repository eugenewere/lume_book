import React from "react";
import { useNavigate } from "react-router-dom";

export const EditorNoOrder: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-blue-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center min-h-[calc(100vh-10rem)]">
        <div className="text-center bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md max-w-md">
          <p className="text-gray-700 dark:text-gray-300">
            No story data available. Please return to the home page.
          </p>
          <button
            onClick={() => navigate("/")}
            className="mt-4 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md transition-colors"
          >
            Return Home
          </button>
        </div>
      </div>
    </div>
  );
};
