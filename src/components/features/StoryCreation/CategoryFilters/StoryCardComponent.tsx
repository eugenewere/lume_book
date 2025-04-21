import React from "react";
import { Button } from "../../../ui/Button";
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
    <div
      className={`
        bg-slate-700/30 backdrop-blur-sm rounded-xl overflow-hidden 
        transform transition-all duration-500 hover:scale-[1.02] 
        border border-slate-600/40 hover:border-amber-300/50
        ${
          animateCards ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }
      `}
      style={{
        animationDelay: `${index * 100}ms`,
        transitionDelay: `${index * 50}ms`,
      }}
    >
      <div className="relative">
        {/* Story image with decorative elements */}
        <div className="relative h-44 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-800/80 to-transparent z-10" />
          <img
            src={story.coverImage}
            alt={story.title}
            className="w-full h-full object-cover"
          />
          {/* Category badge */}
          <div className="absolute top-2 right-2 bg-amber-300/90 text-slate-800 text-xs font-medium px-3 py-1 rounded-full z-20">
            {getTopicTitle()}
          </div>
        </div>

        {/* Story content */}
        <div className="p-5">
          <h3 className="text-xl font-bold text-white mb-2 flex items-center">
            <span className="mr-2 opacity-80">✨</span>
            {story.title}
          </h3>
          <p className="text-slate-300 mb-5 text-sm">{story.description}</p>

          {/* Select story button */}
          <Button
            onClick={() => onStorySelected(story.id)}
            variant="primary"
            fullWidth
            className="rounded-full py-3 bg-gradient-to-r from-amber-400/90 to-amber-500/90 hover:from-amber-300/90 hover:to-amber-400/90 text-slate-800 font-bold transition-all duration-300 transform hover:-translate-y-1 hover:shadow-md"
          >
            Choose This Adventure!
          </Button>
        </div>
      </div>
    </div>
  );
};
