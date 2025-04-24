import React, {
  useState,
  ChangeEvent,
  useImperativeHandle,
  forwardRef,
  useEffect,
} from "react";
import { GeneratedPage } from "../../models/order.model";
import { StoryEditRequest } from "../../types/schemas/story-edit.schema";
import { storyEditSchema } from "../../types/schemas/story-edit.schema";
import { PlusCircle, Trash2 } from "lucide-react";
import { TextArea } from "../forms/TextArea";

export interface EditableStoryContentExposedMethodsRef {
  submitForm: () => Promise<boolean>;
}

interface EditableStoryContentProps {
  orderId: string;
  contentPages: GeneratedPage[];
  onSave?: (data: StoryEditRequest) => Promise<void>;
}

export const EditableStoryContent = forwardRef<
  EditableStoryContentExposedMethodsRef,
  EditableStoryContentProps
>(({ orderId, contentPages, onSave }, ref) => {
  const [editablePages, setEditablePages] = useState(
    [...contentPages]
      .sort((a, b) => a.pageNumber - b.pageNumber)
      .map((page) => ({
        pageNumber: page.pageNumber,
        text: [...page.text],
        imageUrl: page.imageUrl,
      }))
  );

  // State to track validation errors
  const [validationError, setValidationError] = useState<string | null>(null);

  // Update editable pages when contentPages prop changes
  useEffect(() => {
    setEditablePages(
      [...contentPages]
        .sort((a, b) => a.pageNumber - b.pageNumber)
        .map((page) => ({
          pageNumber: page.pageNumber,
          text: [...page.text],
          imageUrl: page.imageUrl,
        }))
    );
  }, [contentPages]);

  useImperativeHandle(
    ref,
    () => ({
      submitForm: async () => {
        try {
          const formData: StoryEditRequest = {
            orderId,
            storyPages: [...editablePages]
              .sort((a, b) => a.pageNumber - b.pageNumber)
              .map(({ pageNumber, text }) => ({
                pageNumber,
                text,
              })),
          };

          const result = storyEditSchema.safeParse(formData);

          if (!result.success) {
            const errorMessages = result.error.errors
              .map((err) => `${err.path.join(".")} - ${err.message}`)
              .join(", ");

            setValidationError(
              `Please fix the following issues: ${errorMessages}`
            );
            return false;
          }

          setValidationError(null);
          onSave && (await onSave(formData));
          return true;
        } catch (error) {
          const errorMessage =
            error instanceof Error
              ? error.message
              : "An unexpected error occurred";

          setValidationError(`Failed to save changes: ${errorMessage}`);
          return false;
        }
      },
    }),
    [editablePages, orderId, onSave]
  );

  // Add a paragraph to a specific page
  const addParagraph = (pageIndex: number) => {
    const updatedPages = [...editablePages];
    updatedPages[pageIndex].text.push("");
    setEditablePages(updatedPages);
  };

  // Remove a paragraph from a specific page
  const removeParagraph = (pageIndex: number, paragraphIndex: number) => {
    const updatedPages = [...editablePages];
    updatedPages[pageIndex].text.splice(paragraphIndex, 1);
    setEditablePages(updatedPages);
  };

  // Update paragraph text
  const updateParagraphText = (
    pageIndex: number,
    paragraphIndex: number,
    text: string
  ) => {
    const updatedPages = [...editablePages];
    updatedPages[pageIndex].text[paragraphIndex] = text;
    setEditablePages(updatedPages);
  };

  return (
    <div className="space-y-8">
      <div className="bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700 rounded-lg p-4 mb-6 flex items-center">
        <div className="bg-amber-100 dark:bg-amber-800 p-2 rounded-full mr-3">
          <PlusCircle className="h-5 w-5 text-amber-600 dark:text-amber-300" />
        </div>
        <p className="text-amber-800 dark:text-amber-200 text-sm">
          You can now edit your story. Make your changes and click 'Save
          Changes' when you're done.
        </p>
      </div>

      {validationError && (
        <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 rounded-lg p-4 mb-6">
          <p className="text-red-800 dark:text-red-200 text-sm">
            {validationError}
          </p>
        </div>
      )}

      {editablePages.map((page, pageIndex) => (
        <div
          key={page.pageNumber}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden"
        >
          <div className="flex flex-col md:flex-row">
            {/* Page image */}
            {page.imageUrl && (
              <div className="w-full md:w-1/2 relative">
                <div className="aspect-square md:aspect-auto md:h-full">
                  <img
                    src={page.imageUrl}
                    alt={`Page ${page.pageNumber} illustration`}
                    className="w-full h-full object-contain md:object-cover"
                  />
                </div>
              </div>
            )}

            {/* Editable page text */}
            <div className={`p-6 ${page.imageUrl ? "md:w-1/2" : "w-full"}`}>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
                <span className="bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm font-bold">
                  {page.pageNumber}
                </span>
                Page {page.pageNumber}
              </h3>

              <div className="space-y-3">
                {page.text.map((paragraph, paragraphIndex) => (
                  <div
                    key={`${page.pageNumber}-${paragraphIndex}`}
                    className="relative"
                  >
                    <TextArea
                      rows={3}
                      value={paragraph}
                      onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                        updateParagraphText(
                          pageIndex,
                          paragraphIndex,
                          e.target.value
                        )
                      }
                      className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-white"
                    />
                    {page.text.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          removeParagraph(pageIndex, paragraphIndex)
                        }
                        className="absolute top-2 right-2 text-gray-400 hover:text-red-500 p-1 rounded-full bg-white dark:bg-gray-800 shadow-sm"
                        aria-label="Remove paragraph"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => addParagraph(pageIndex)}
                  className="mt-2 text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center"
                >
                  <PlusCircle className="h-4 w-4 mr-1" />
                  Add Paragraph
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
});
