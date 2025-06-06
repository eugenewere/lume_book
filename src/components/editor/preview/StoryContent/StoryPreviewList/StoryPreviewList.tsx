import { StoryPreviewLoader } from "./StoryPreviewLoader";
import { isPageProcessing } from "../../../../../utils/story.utils";
import { Card, CardBody } from "../../../../ui";
import { GeneratedSocketPage } from "../../../../../hooks/useSocketImage";

type StoryPreviewListProps = {
  contentPages: GeneratedSocketPage[];
};

const COVER_PAGE_SLICE = 1;

const StoryPreviewList: React.FC<StoryPreviewListProps> = ({
  contentPages,
}) => {
  return (
    <>
      {contentPages.slice(COVER_PAGE_SLICE).map((page, pageIndex) => {
        return (
          <Card
            id={`page-${pageIndex + 1}`}
            key={pageIndex}
            variant="elevated"
            padding="none"
            className="overflow-hidden"
          >
            <div className="flex flex-col md:flex-row">
              {isPageProcessing(page) ? (
                <StoryPreviewLoader />
              ) : (
                <div className="w-full md:w-1/2 relative">
                  <div className="aspect-square md:aspect-auto md:h-full">
                    <img
                      src={page.imageUrl}
                      alt={`Page ${pageIndex + 1} illustration`}
                      className="w-full h-full object-contain md:object-cover"
                    />
                  </div>
                </div>
              )}

              {/* Page text */}
              <CardBody
                className={`p-6 ${
                  isPageProcessing(page) ? "w-full" : "md:w-1/2"
                }`}
              >
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
                  <span className="bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm font-bold">
                    {pageIndex + 1}
                  </span>
                  Page {pageIndex + 1}
                </h3>

                <div className="space-y-3">
                  {page.text &&
                    page.text.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-gray-700 dark:text-gray-300 leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                </div>
              </CardBody>
            </div>
          </Card>
        );
      })}
    </>
  );
};

export default StoryPreviewList;
