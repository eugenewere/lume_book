import { useSelector } from "react-redux";
import { appConfigSelectors } from "../../../../store/appConfig/appConfig.selectors";
import { useMemo } from "react";
import { Button, Card, CardBody, Badge } from "../../../ui";
import { BookCreationStep } from "../StoryCreationFlow";
import { flowsSelectors } from "../../../../store/flows/flows.selectors";

interface StoryPreviewStepProps {
  handleStepNavigation: (step: BookCreationStep) => void;
}

export const StoryPreviewStep: React.FC<StoryPreviewStepProps> = ({
  handleStepNavigation,
}) => {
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
    handleStepNavigation(BookCreationStep.CUSTOMIZE_STORY);
  };

  const handleSelectAnotherStory = () => {
    handleStepNavigation(BookCreationStep.STORY_SELECTION);
  };

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex-1 px-4 py-6 md:px-8 md:py-8 rounded-lg max-w-5xl mx-auto overflow-auto">
        {/* Book Title Header */}
        <h2 className="text-xl md:text-2xl font-bold text-center mb-6 text-gray-100">
          {selectedStoryCatalogue.title}
        </h2>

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
                <h3 className="text-lg font-semibold mb-2 text-gray-200">
                  Description
                </h3>
                <p className="text-gray-300 text-sm md:text-base">
                  {selectedStoryCatalogue.description}
                </p>
              </CardBody>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card variant="filled" className="bg-gray-800 border-gray-700">
                <CardBody>
                  <h3 className="text-md font-semibold mb-2 text-gray-200">
                    Age Group
                  </h3>
                  <p className="text-gray-300 text-sm md:text-base">
                    {selectedStoryCatalogue.ageGroup?.length > 0
                      ? `Ages ${Math.min(
                          ...selectedStoryCatalogue.ageGroup
                        )}-${Math.max(...selectedStoryCatalogue.ageGroup)}`
                      : "For all ages"}
                  </p>
                </CardBody>
              </Card>

              <Card variant="filled" className="bg-gray-800 border-gray-700">
                <CardBody>
                  <h3 className="text-md font-semibold mb-2 text-gray-200">
                    Gender
                  </h3>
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
                    <h3 className="text-md font-semibold mb-2 text-gray-200">
                      Categories
                    </h3>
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
          <h3 className="text-lg font-semibold mb-4 text-center text-gray-200">
            Why This Story?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div className="flex flex-col items-center p-4 bg-gray-700 rounded-lg">
              <div className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center mb-2">
                <span className="text-blue-100 font-bold">1</span>
              </div>
              <p className="text-center text-sm text-gray-300">
                Personalized for your child
              </p>
            </div>
            <div className="flex flex-col items-center p-4 bg-gray-700 rounded-lg">
              <div className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center mb-2">
                <span className="text-blue-100 font-bold">2</span>
              </div>
              <p className="text-center text-sm text-gray-300">
                Beautiful AI-generated illustrations
              </p>
            </div>
            <div className="flex flex-col items-center p-4 bg-gray-700 rounded-lg">
              <div className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center mb-2">
                <span className="text-blue-100 font-bold">3</span>
              </div>
              <p className="text-center text-sm text-gray-300">
                Engaging storyline with learning opportunities
              </p>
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
          className="w-full md:w-auto"
        >
          Select Another Story
        </Button>
        <Button
          onClick={handleContinue}
          variant="solid"
          colorScheme="primary"
          size="lg"
          className="w-full md:w-auto"
        >
          Continue to Customization
        </Button>
      </div>
    </div>
  );
};
