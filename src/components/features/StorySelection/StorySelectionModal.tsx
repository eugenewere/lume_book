import React from "react";
import { Button } from "../../ui/Button";
import { ChildProfile } from "../../../types/child/child.types";

interface StorySelectionModalProps {
  childProfile: ChildProfile;
  onClose: () => void;
  onStorySelected: (storyId: string) => void;
}

// Mock story data
const storyOptions = [
  {
    id: "adventure-jungle",
    title: "Jungle Adventure",
    description: "An exciting adventure through a magical jungle",
    coverImage: "https://via.placeholder.com/150",
  },
  {
    id: "space-explorer",
    title: "Space Explorer",
    description: "Discover new planets and meet friendly aliens",
    coverImage: "https://via.placeholder.com/150",
  },
  {
    id: "underwater-quest",
    title: "Underwater Quest",
    description: "Explore the depths of the ocean with sea creatures",
    coverImage: "https://via.placeholder.com/150",
  },
  {
    id: "dinosaur-park",
    title: "Dinosaur Park",
    description: "Travel back in time to the age of dinosaurs",
    coverImage: "https://via.placeholder.com/150",
  },
];

export const StorySelectionModal: React.FC<StorySelectionModalProps> = ({
  childProfile,
  onClose,
  onStorySelected,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-auto rounded-lg bg-white p-6 shadow-xl dark:bg-gray-800">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-800 dark:hover:text-white"
          aria-label="Close"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <h2 className="mb-6 text-center text-2xl font-bold text-gray-900 dark:text-white">
          Choose a Story for {childProfile.name}
        </h2>

        <p className="mb-6 text-center text-gray-600 dark:text-gray-300">
          Select a story template that will feature {childProfile.name} as the
          main character
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2">
          {storyOptions.map((story) => (
            <div
              key={story.id}
              className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md transition-all hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
            >
              <div className="aspect-w-16 aspect-h-9 w-full">
                <img
                  src={story.coverImage}
                  alt={story.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                  {story.title}
                </h3>
                <p className="mb-4 text-gray-600 dark:text-gray-300">
                  {story.description}
                </p>
                <Button
                  onClick={() => onStorySelected(story.id)}
                  variant="primary"
                  fullWidth
                >
                  Select Story
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
