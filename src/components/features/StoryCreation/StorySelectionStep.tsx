import React, { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import { ArrowLeft } from "lucide-react";
import { Button, H1, H2, Paragraph, Card, CardBody } from "../../ui";
import { CategoryFilterComponent } from "./CategoryFilters/CategoryFilterComponent";
import { EmptyStateComponent } from "./CategoryFilters/EmptyStateComponent";
import { StoryCardComponent } from "./CategoryFilters/StoryCardComponent";
import { appConfigSelectors } from "../../../store/appConfig/appConfig.selectors";
import { BookTopicT } from "../../../models/bookTopic.model";
import { BookCatalogue } from "../../../models/bookCatalogue.model";

import { useAppDispatch } from "../../../store";
import { flowsActions } from "../../../store/flows/flows.actions";
import { flowsSelectors } from "../../../store/flows/flows.selectors";
import { BookCreationStepEnum } from "../../../enums/bookCreationFlow.enum";

export interface StoryOption {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  topic?: string;
  category?: string;
}

interface StorySelectionStepProps {
  handleStepNavigation: (step: BookCreationStepEnum) => void;
}

export const StorySelectionStep: React.FC<StorySelectionStepProps> = ({
  handleStepNavigation,
}) => {
  const dispatch = useAppDispatch();
  const childProfile = useSelector(flowsSelectors.childProfile);
  const selectedStoryId = useSelector(flowsSelectors.selectedStoryId);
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
    category: topic.category,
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

  useEffect(() => {
    if (!selectedStoryId) return;

    handleStepNavigation(BookCreationStepEnum.STORY_PREVIEW);
  }, [selectedStoryId]);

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
      handleStepNavigation(BookCreationStepEnum.STORY_PREVIEW);
    },
    [handleStepNavigation]
  );

  const handleBack = useCallback(() => {
    handleStepNavigation(BookCreationStepEnum.CHILD_PROFILE);
  }, [handleStepNavigation]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto max-w-6xl px-4 py-6 space-y-6">
        {/* Header Section */}
        <header className="flex items-center gap-4">
          <Button
            onClick={handleBack}
            variant="ghost"
            size="md"
            isRound
            leftIcon={<ArrowLeft size={20} />}
            className="bg-white/10 hover:bg-white/20 text-white border border-white/20"
            aria-label="Go back"
          />
          <H1 variant="gradient" weight="extrabold" className="flex-1">
            Choose a Story
          </H1>
        </header>

        {/* Child Profile Section */}
        {childProfile && (
          <Card
            variant="filled"
            className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50"
            padding="lg"
          >
            <CardBody padding="none">
              <div className="flex items-center gap-6">
                {childProfile.originalChildImageUrl && (
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-primary-400 shadow-lg">
                        <img
                          src={childProfile.originalChildImageUrl}
                          alt={`${childProfile.name}'s profile`}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="absolute -top-1 -right-1 h-6 w-6 bg-primary-400 rounded-full flex items-center justify-center">
                        <span className="text-xs">✨</span>
                      </div>
                    </div>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <H2 variant="default" weight="bold" className="mb-1">
                    {childProfile.name}'s Story Adventure
                  </H2>
                  <Paragraph className="text-gray-300">
                    Choose a magical story to begin the adventure!
                  </Paragraph>
                </div>
              </div>
            </CardBody>
          </Card>
        )}

        {/* Category Filters */}
        <Card
          variant="outline"
          className="bg-slate-800/30 border-slate-700/50"
          padding="lg"
        >
          <CategoryFilterComponent
            storyOptions={storyOptions}
            bookTopics={bookTopics}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            setFilteredStories={setFilteredStories}
            setAnimateCards={setAnimateCards}
          />
        </Card>

        {/* Stories Grid */}
        {filteredStories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStories.map((story, index) => (
              <StoryCardComponent
                key={`${story.id}-${story.topic || "unknown"}`}
                story={story}
                index={index}
                animateCards={animateCards}
                onStorySelected={handleStorySelected}
                bookTopics={bookTopics}
              />
            ))}
          </div>
        ) : (
          <Card
            variant="outline"
            className="bg-slate-800/30 border-slate-700/50"
            padding="xl"
          >
            <EmptyStateComponent
              childName={childProfile?.name || "Child"}
              onReset={() => setSelectedCategory("all")}
            />
          </Card>
        )}
      </div>
    </div>
  );
};
