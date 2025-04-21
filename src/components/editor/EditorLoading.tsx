import React, { useState, useEffect } from "react";
import { StoryProgressTracker } from "./StoryProgressTracker";
import socketIOService from "../../socketIO/socketIOService";
import { SOCKET_IO_EVENTS } from "../../constants/socket-io.constants";

interface StoryProgress {
  page: number;
  totalPages: number;
  message: string;
}

export const EditorLoading: React.FC = () => {
  const [progress, setProgress] = useState<StoryProgress>({
    page: 0,
    totalPages: 1,
    message: "Preparing your story...",
  });

  useEffect(() => {
    const handleProgress = (data: StoryProgress) => {
      setProgress(data);
    };

    socketIOService.on(SOCKET_IO_EVENTS.STORY_PROGRESS, handleProgress);

    return () => {
      // Properly clean up the socket listener
      socketIOService.off(SOCKET_IO_EVENTS.STORY_PROGRESS, handleProgress);
    };
  }, []);

  return (
    <div className="bg-blue-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center min-h-[calc(100vh-10rem)]">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
            Creating your story...
          </h2>

          <StoryProgressTracker
            currentPage={progress.page}
            totalPages={progress.totalPages}
            message={progress.message}
          />
        </div>
      </div>
    </div>
  );
};
