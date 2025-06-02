import React from "react";
import { Button, Card, CardBody, Badge, H3, Image } from "../../../ui";
import { StoryOption } from "../StorySelectionStep";
import { BookTopicT } from "../../../../models/bookTopic.model";

interface StoryCardComponentProps {
  story: StoryOption;
  index: number;
  animateCards: boolean;
  onStorySelected: (storyId: string) => void;
  bookTopics: BookTopicT[];
}

export const StoryCardComponent: React.FC<StoryCardComponentProps> = ({
  story,
  index,
  animateCards,
  onStorySelected,
  bookTopics,
}) => {
  // Get the topic title for the story's category
  const getTopicTitle = (): string => {
    if (!story.category) return story.topic || "Adventure";

    const matchingTopic = bookTopics.find(
      (topic) => topic.category === story.category
    );
    if (matchingTopic) {
      return matchingTopic.title;
    }

    // Fallback to formatting the category name if no matching topic found
    return (
      story.category.charAt(0).toUpperCase() +
      story.category.slice(1).toLowerCase()
    );
  };

  return (
    <Card
      variant="filled"
      isHoverable
      className={`
        bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 
        hover:border-primary-400/50 hover:bg-slate-800/60
        transform transition-all duration-500 hover:scale-[1.02]
        ${
          animateCards ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }
      `}
      style={{
        animationDelay: `${index * 100}ms`,
        transitionDelay: `${index * 50}ms`,
      }}
      padding="none"
    >
      <div className="relative overflow-hidden">
        {/* Story image with decorative elements */}
        <div className="relative">
          <Image
            src={story.coverImage}
            alt={story.title}
            aspectRatio="4:3"
            className="w-full transition-transform duration-300 hover:scale-105"
            fallback="/placeholder-book.jpg"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />

          {/* Category badge */}
          <div className="absolute top-3 right-3">
            <Badge variant="solid" colorScheme="secondary" size="xs">
              {getTopicTitle()}
            </Badge>
          </div>
        </div>

        {/* Story content */}
        <CardBody padding="md">
          <div className="space-y-3">
            <H3
              size="md"
              weight="semibold"
              variant="default"
              className="truncate leading-tight"
            >
              {story.title}
            </H3>

            <Button
              onClick={() => onStorySelected(story.id)}
              variant="solid"
              colorScheme="secondary"
              size="sm"
              fullWidth
              className="font-medium"
            >
              Choose Story
            </Button>
          </div>
        </CardBody>
      </div>
    </Card>
  );
};
