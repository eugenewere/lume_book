import React, { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import { BookCreationStep } from "./StoryCreationFlow";
import { ArrowLeft } from "lucide-react";
import { Button } from "../../ui";
import { CategoryFilterComponent } from "./CategoryFilters/CategoryFilterComponent";
import { EmptyStateComponent } from "./CategoryFilters/EmptyStateComponent";
import { StoryCardComponent } from "./CategoryFilters/StoryCardComponent";
import { appConfigSelectors } from "../../../store/appConfig/appConfig.selectors";
import { BookTopicT } from "../../../models/bookTopic.model";
import { BookCatalogue } from "../../../models/bookCatalogue.model";
import { BookCategoryEnum } from "../../../enums/server.enum";
import { useAppDispatch } from "../../../store";
import { flowsActions } from "../../../store/flows/flows.actions";
import { flowsSelectors } from "../../../store/flows/flows.selectors";

export interface StoryOption {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  topic?: string;
  category?: BookCategoryEnum;
}

interface StorySelectionStepProps {
  handleStepNavigation: (step: BookCreationStep) => void;
}

export const StorySelectionStep: React.FC<StorySelectionStepProps> = ({
  handleStepNavigation,
}) => {
  const dispatch = useAppDispatch();
  const childProfile = useSelector(flowsSelectors.childProfile);
  const bookTopics: BookTopicT[] =
    useSelector(appConfigSelectors.bookTopics) || [];

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [filteredStories, setFilteredStories] = useState<StoryOption[]>([]);
  const [animateCards, setAnimateCards] = useState(false);

  // Convert BookCatalogue items to StoryOption format
  const convertToStoryOption = (
    book: BookCatalogue,
    topic: BookTopicT
  ): StoryOption => ({
    id: book.id.toString(),
    title: book.title,
    description: book.description,
    coverImage: book.image.default,
    category: topic.category as BookCategoryEnum,
    topic: topic.title,
  });

  // Create story options from the book topics
  const storyOptions: StoryOption[] = React.useMemo(() => {
    const options: StoryOption[] = [];

    bookTopics.forEach((topic) => {
      if (topic.books && topic.books.length > 0) {
        const topicStories = topic.books.map((book) =>
          convertToStoryOption(book, topic)
        );
        options.push(...topicStories);
      }
    });

    return options;
  }, [bookTopics]);

  // Initialize filtered stories when storyOptions changes
  useEffect(() => {
    setFilteredStories(storyOptions);
    setAnimateCards(false);
    const timeout = setTimeout(() => setAnimateCards(true), 50);
    return () => clearTimeout(timeout);
  }, [storyOptions]);

  useEffect(() => {
    if (selectedCategory === "all") {
      setFilteredStories(storyOptions);
    }
  }, [selectedCategory, storyOptions]);

  const handleStorySelected = useCallback(
    (storyId: string) => {
      dispatch(flowsActions.setSelectedStory(+storyId));
      handleStepNavigation(BookCreationStep.STORY_PREVIEW);
    },
    [handleStepNavigation]
  );

  const handleBack = useCallback(() => {
    handleStepNavigation(BookCreationStep.CHILD_PROFILE);
  }, [handleStepNavigation]);

  return (
    <div className="p-6 h-full w-full overflow-auto bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="flex items-center mb-6">
        <Button
          onClick={handleBack}
          variant="ghost"
          size="sm"
          isRound
          leftIcon={<ArrowLeft size={20} />}
          className="mr-3 bg-white/10 hover:bg-white/20 text-white"
          aria-label="Go back"
        />

        <h1 className="text-2xl font-bold text-white">Choose a Story</h1>
      </div>

      <div className="mb-8 mt-6 bg-slate-700/40 backdrop-blur-sm rounded-xl p-6 flex items-center shadow-md border border-slate-600/30">
        {childProfile?.originalChildImageUrl && (
          <div className="h-20 w-20 overflow-hidden rounded-full border-2 border-amber-300/70 mr-5 shadow-sm">
            <img
              src={childProfile.originalChildImageUrl}
              alt={`${childProfile?.name}'s profile`}
              className="h-full w-full object-cover"
            />
          </div>
        )}
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-white">
            {childProfile?.name}'s Story Adventure
          </h2>
          <p className="text-amber-200/90 mt-2 text-lg">
            Choose a magical story to begin!
          </p>
        </div>
      </div>

      <CategoryFilterComponent
        storyOptions={storyOptions}
        bookTopics={bookTopics}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        setFilteredStories={setFilteredStories}
        setAnimateCards={setAnimateCards}
      />

      {filteredStories.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {filteredStories.map((story, index) => (
            <StoryCardComponent
              key={story.id}
              story={story}
              index={index}
              animateCards={animateCards}
              onStorySelected={handleStorySelected}
              bookTopics={bookTopics}
            />
          ))}
        </div>
      ) : (
        <EmptyStateComponent
          childName={childProfile?.name!}
          onReset={() => setSelectedCategory("all")}
        />
      )}
    </div>
  );
};
