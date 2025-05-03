import { StoryPreviewLoader } from "./StoryPreviewLoader";
import { PredictionStatus } from "../../../../enums/prediction.enum";
import { IntendedPage } from "../../../../store/editor/editor.types";
import { useCallback } from "react";

type StoryPreviewListProps = {
  contentPages: IntendedPage[];
};

const StoryPreviewList: React.FC<StoryPreviewListProps> = ({
  contentPages,
}) => {
  const isPageProcessing = useCallback((page: IntendedPage) => {
    return (
      !page.status ||
      page.status === PredictionStatus.PROCESSING ||
      page.status === PredictionStatus.PENDING ||
      page.status === PredictionStatus.STARTING
    );
  }, []);

  return (
    <>
      {contentPages.slice(1).map((page, pageIndex) => {
        return (
          <div
            id={`page-${pageIndex + 1}`}
            key={pageIndex}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden"
          >
            <div className="flex flex-col md:flex-row">
              {/* Page image or loading state */}
              {isPageProcessing(page) ? (
                <StoryPreviewLoader />
              ) : (
                <div className="w-full md:w-1/2 relative">
                  <div className="aspect-square md:aspect-auto md:h-full">
                    <img
                      src={page.selectedBookImage}
                      alt={`Page ${pageIndex + 1} illustration`}
                      className="w-full h-full object-contain md:object-cover"
                    />
                  </div>
                </div>
              )}

              {/* Page text */}
              <div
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
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default StoryPreviewList;
