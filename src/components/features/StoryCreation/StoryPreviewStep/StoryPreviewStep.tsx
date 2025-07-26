import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { useAppDispatch } from "../../../../store";
import { flowsActions } from "../../../../store/flows/flows.actions";
import { Button, Card, CardBody, Badge, H2, H3, Paragraph } from "../../../ui";
import { appConfigSelectors } from "../../../../store/appConfig/appConfig.selectors";
import { flowsSelectors } from "../../../../store/flows/flows.selectors";
import { BookCreationStepEnum } from "../../../../enums/bookCreationFlow.enum";

interface StoryPreviewStepProps {
  handleStepNavigation: (step: BookCreationStepEnum) => void;
}

export const StoryPreviewStep: React.FC<StoryPreviewStepProps> = ({
  handleStepNavigation,
}) => {
  const dispatch = useAppDispatch();
  const selectedStoryId = useSelector(flowsSelectors.selectedStoryId);
  const storyCatalogue = useSelector(appConfigSelectors.bookCatalogue);

  const selectedStoryCatalogue = useMemo(() => {
    return storyCatalogue?.find((story) => story.id === selectedStoryId);
  }, [storyCatalogue, selectedStoryId]);

  if (!selectedStoryCatalogue) {
    return (
      <div className="flex justify-center p-6 text-gray-200">
        Story not found
      </div>
    );
  }

  const handleContinue = () => {
    handleStepNavigation(BookCreationStepEnum.CHOOSING_PRICING_TIER);
  };

  const handleSelectAnotherStory = () => {
    dispatch(flowsActions.clearSelectedStory());
    handleStepNavigation(BookCreationStepEnum.STORY_SELECTION);
  };

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex-1 px-4 py-6 md:px-8 md:py-8 rounded-lg max-w-5xl mx-auto overflow-auto">
        {/* Book Title Header */}
        <H2
          size="xl"
          weight="bold"
          align="center"
          variant="default"
          className="mb-6 text-gray-100"
        >
          {selectedStoryCatalogue.title}
        </H2>

        {/* Book Preview Section */}
        <div className="flex flex-col md:flex-row gap-6 mb-8">
          {/* Book Cover */}
          <div className="flex justify-center md:justify-start md:w-1/3">
            <Card
              variant="elevated"
              padding="none"
              className="relative w-[180px] md:w-[220px] aspect-[3/4] overflow-hidden transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-gray-700 border-gray-600"
            >
              {selectedStoryCatalogue.image ? (
                <img
                  src={selectedStoryCatalogue.image.default}
                  alt={`Cover for ${selectedStoryCatalogue.title}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gray-600 flex items-center justify-center">
                  <span className="text-gray-300">Cover Preview</span>
                </div>
              )}
              {selectedStoryCatalogue.isBestseller && (
                <div className="absolute top-3 right-3">
                  <Badge variant="solid" colorScheme="warning" size="sm">
                    Bestseller
                  </Badge>
                </div>
              )}
            </Card>
          </div>

          {/* Book Details */}
          <div className="md:w-2/3 flex flex-col">
            <Card variant="filled" className="mb-4 bg-gray-800 border-gray-700">
              <CardBody>
                <H3
                  size="lg"
                  weight="semibold"
                  variant="default"
                  className="mb-2 text-gray-200"
                >
                  Description
                </H3>
                <Paragraph size="sm" className="text-gray-300 md:text-base">
                  {selectedStoryCatalogue.description}
                </Paragraph>
              </CardBody>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card variant="filled" className="bg-gray-800 border-gray-700">
                <CardBody>
                  <H3
                    size="md"
                    weight="semibold"
                    variant="default"
                    className="mb-2 text-gray-200"
                  >
                    Age Group
                  </H3>
                  <Paragraph size="sm" className="text-gray-300 md:text-base">
                    {selectedStoryCatalogue.ageGroup?.length > 0
                      ? `Ages ${Math.min(
                          ...selectedStoryCatalogue.ageGroup
                        )}-${Math.max(...selectedStoryCatalogue.ageGroup)}`
                      : "For all ages"}
                  </Paragraph>
                </CardBody>
              </Card>

              <Card variant="filled" className="bg-gray-800 border-gray-700">
                <CardBody>
                  <H3
                    size="md"
                    weight="semibold"
                    variant="default"
                    className="mb-2 text-gray-200"
                  >
                    Gender
                  </H3>
                  <div className="flex flex-wrap gap-2">
                    {selectedStoryCatalogue.gender?.map((gender, index) => (
                      <Badge
                        key={index}
                        variant="subtle"
                        colorScheme="info"
                        size="sm"
                      >
                        {gender}
                      </Badge>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </div>

            {selectedStoryCatalogue.category &&
              selectedStoryCatalogue.category.length > 0 && (
                <Card
                  variant="filled"
                  className="mt-4 bg-gray-800 border-gray-700"
                >
                  <CardBody>
                    <H3
                      size="md"
                      weight="semibold"
                      variant="default"
                      className="mb-2 text-gray-200"
                    >
                      Categories
                    </H3>
                    <div className="flex flex-wrap gap-2">
                      {selectedStoryCatalogue.category.map(
                        (category, index) => (
                          <Badge
                            key={index}
                            variant="subtle"
                            colorScheme="info"
                            size="sm"
                          >
                            {category}
                          </Badge>
                        )
                      )}
                    </div>
                  </CardBody>
                </Card>
              )}
          </div>
        </div>

        {/* Story Highlights Section - Optional */}
        {/* <div className="mb-8 px-4 py-5 bg-gray-800 rounded-lg shadow-md border border-gray-700">
          <H3 size="lg" weight="semibold" align="center" variant="default" className="mb-4 text-gray-200">
            Why This Story?
          </H3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div className="flex flex-col items-center p-4 bg-gray-700 rounded-lg">
              <div className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center mb-2">
                <span className="text-blue-100 font-bold">1</span>
              </div>
              <Paragraph size="sm" align="center" className="text-gray-300">
                Personalized for your child
              </Paragraph>
            </div>
            <div className="flex flex-col items-center p-4 bg-gray-700 rounded-lg">
              <div className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center mb-2">
                <span className="text-blue-100 font-bold">2</span>
              </div>
              <Paragraph size="sm" align="center" className="text-gray-300">
                Beautiful AI-generated illustrations
              </Paragraph>
            </div>
            <div className="flex flex-col items-center p-4 bg-gray-700 rounded-lg">
              <div className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center mb-2">
                <span className="text-blue-100 font-bold">3</span>
              </div>
              <Paragraph size="sm" align="center" className="text-gray-300">
                Engaging storyline with learning opportunities
              </Paragraph>
            </div>
          </div>
        </div> */}
      </div>

      {/* Action Buttons - Fixed at bottom */}
      <div className="sticky bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 p-4 flex justify-center gap-4">
        <Button
          onClick={handleSelectAnotherStory}
          variant="outline"
          colorScheme="secondary"
          size="lg"
          className="w-full md:w-auto text-sm md:text-lg"
        >
          Select Another
        </Button>
        <Button
          onClick={handleContinue}
          variant="solid"
          colorScheme="primary"
          size="lg"
          className="w-full md:w-auto text-sm md:text-lg"
        >
          <span className="md:hidden">Continue</span>
          <span className="hidden md:inline">Continue to Format Selection</span>
        </Button>
      </div>
    </div>
  );
};
