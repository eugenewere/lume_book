import { RefreshCcw } from "lucide-react";

export const StoryPreviewLoader = () => {
  return (
    <div>
      <div className="w-full md:w-1/2 relative bg-gray-50 dark:bg-gray-700">
        <div className="aspect-square md:aspect-auto md:h-full flex flex-col items-center justify-center">
          <RefreshCcw className="h-10 w-10 text-primary-500 dark:text-primary-400 animate-spin mb-3" />
          <p className="text-gray-600 dark:text-gray-300 text-sm font-medium">
            Generating illustration...
          </p>
        </div>
      </div>
    </div>
  );
};
