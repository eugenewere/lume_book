import React, { useEffect } from "react";
import { Button, H3 } from "../../../ui";
import { StoryOption } from "../StorySelectionStep";
import { BookTopicT } from "../../../../models/bookTopic.model";

interface CategoryFilterComponentProps {
  storyOptions: StoryOption[];
  bookTopics: BookTopicT[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  setFilteredStories: (stories: StoryOption[]) => void;
  setAnimateCards: (animate: boolean) => void;
}

export const CategoryFilterComponent: React.FC<
  CategoryFilterComponentProps
> = ({
  storyOptions,
  bookTopics,
  selectedCategory,
  setSelectedCategory,
  setFilteredStories,
  setAnimateCards,
}) => {
  // Make sure the initial filter is applied correctly
  useEffect(() => {
    if (selectedCategory === "all") {
      setFilteredStories(storyOptions);
    } else {
      handleCategorySelect(selectedCategory);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle category selection
  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);

    // Filter stories based on the selected category
    if (category === "all") {
      setFilteredStories(storyOptions);
    } else {
      // Find the selected topic
      const selectedTopic = bookTopics.find(
        (topic) => topic.category === category
      );

      // If topic has no books, show empty state
      if (!selectedTopic || selectedTopic.books.length === 0) {
        setFilteredStories([]);
      } else {
        // Filter stories by the selected category
        const filtered = storyOptions.filter(
          (story) => story.category === category
        );
        setFilteredStories(filtered);
      }
    }

    // Trigger animation
    setAnimateCards(false);
    setTimeout(() => setAnimateCards(true), 50);
  };

  return (
    <div className="mb-8">
      <H3 size="lg" weight="medium" variant="default" className="mb-4">
        Story Categories:
      </H3>
      <div className="flex flex-wrap gap-3">
        <Button
          onClick={() => handleCategorySelect("all")}
          variant={selectedCategory === "all" ? "solid" : "outline"}
          colorScheme={selectedCategory === "all" ? "primary" : "secondary"}
          size="sm"
          isRound
          className={
            selectedCategory === "all" ? "ring-2 ring-amber-300/70" : ""
          }
        >
          All Categories
        </Button>

        {bookTopics.map((topic) => (
          <Button
            key={topic._id}
            onClick={() => handleCategorySelect(topic.category)}
            variant={selectedCategory === topic.category ? "solid" : "outline"}
            colorScheme={
              selectedCategory === topic.category ? "primary" : "secondary"
            }
            size="sm"
            isRound
            className={
              selectedCategory === topic.category
                ? "ring-2 ring-amber-300/70"
                : ""
            }
          >
            {topic.title}
          </Button>
        ))}
      </div>
    </div>
  );
};
