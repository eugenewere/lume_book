import React from "react";
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  Card,
  CardBody,
  CardFooter,
} from "../../ui";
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
    <Modal
      isOpen={true}
      onClose={onClose}
      size="xl"
      closeOnOverlayClick={true}
      closeOnEsc={true}
    >
      <ModalHeader onClose={onClose}>
        Choose a Story for {childProfile.name}
      </ModalHeader>

      <ModalBody>
        <p className="mb-6 text-center text-gray-600 dark:text-gray-300">
          Select a story template that will feature {childProfile.name} as the
          main character
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2">
          {storyOptions.map((story) => (
            <Card
              key={story.id}
              variant="outline"
              isHoverable
              isPressable
              onClick={() => onStorySelected(story.id)}
              padding="none"
            >
              <div className="aspect-w-16 aspect-h-9 w-full">
                <img
                  src={story.coverImage}
                  alt={story.title}
                  className="h-48 w-full object-cover rounded-t-lg"
                />
              </div>
              <CardBody>
                <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                  {story.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {story.description}
                </p>
              </CardBody>
              <CardFooter>
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    onStorySelected(story.id);
                  }}
                  variant="solid"
                  colorScheme="primary"
                  fullWidth
                >
                  Select Story
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </ModalBody>
    </Modal>
  );
};
