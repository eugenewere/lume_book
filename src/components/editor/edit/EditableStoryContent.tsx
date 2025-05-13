import { useCallback, useMemo, useState } from "react";
import { PlusCircle, Trash2 } from "lucide-react";
import { TextArea } from "../../forms/TextArea";
import { GeneratedPageMap } from "../../../store/editor/editor.types";
import { useAppDispatch } from "../../../store";
import { editorActions } from "../../../store/editor/editor.actions";
import { debounce } from "../../../utils/common.utils";
import { isPageProcessing } from "../../../utils/story.utils";
import { EditorCandidateImages } from "./EditorCandidateImages";
import { StoryPreviewLoader } from "../preview/StoryContent/StoryPreviewList/StoryPreviewLoader";
import { GeneratedPage } from "../../../models/order.model";
import { paragraphSchema } from "../../../types/schemas/story.schema";
import { ZodError } from "zod";

const MAX_CHARACTERS = 150;

interface EditableStoryContentProps {
  generatedPagesMap: GeneratedPageMap;
}

export const EditableStoryContent = ({
  generatedPagesMap,
}: EditableStoryContentProps) => {
  const dispatch = useAppDispatch();

  const [validationError, setValidationError] = useState<string | null>(null);
  const [localTexts, setLocalTexts] = useState<Record<string, string>>({});

  const handleRemoveParagraph = useCallback(
    (pageNumber: number, paragraphIndex: number) => {
      dispatch(
        editorActions.removePageParagraph({
          pageNumber,
          paragraphIndex,
        })
      );
    },
    []
  );

  const handleAddParagraph = useCallback((pageNumber: number) => {
    dispatch(
      editorActions.addPageParagraph({
        pageNumber,
        paragraphIndex: 0,
      })
    );
  }, []);

  const editablePages = useMemo((): GeneratedPage[] => {
    return Object.values(generatedPagesMap).slice(1);
  }, [generatedPagesMap]);

  const debouncedUpdateText = useMemo(() => {
    return debounce(
      (pageNumber: number, paragraphIndex: number, text: string) => {
        // Apply final schema that trims whitespace when storing in Redux
        // const finalText = finalParagraphSchema.parse(text);
        dispatch(
          editorActions.updatePageParagraph({
            pageNumber,
            paragraphIndex,
            text: text,
          })
        );
      },
      1000
    );
  }, []);

  const handleTextChange = useCallback(
    (pageNumber: number, paragraphIndex: number, text: string) => {
      const key = `${pageNumber}-${paragraphIndex}`;

      try {
        // Use schema that preserves trailing whitespace during editing
        const validatedText = paragraphSchema.parse(text);

        // Update local state with validated text for immediate feedback
        // This will keep trailing spaces and line breaks
        setLocalTexts((prev) => ({
          ...prev,
          [key]: validatedText,
        }));

        // Clear any previous validation errors
        setValidationError(null);

        // Debounce the store update with validated text
        // The debounced function will apply final formatting
        debouncedUpdateText(pageNumber, paragraphIndex, validatedText);
      } catch (error) {
        // This is just for the global error display when character limit exceeded
        if (error instanceof ZodError && error.errors.length > 0) {
          setValidationError(error.errors[0].message);
        }

        // Still update local state with the original text for responsiveness
        setLocalTexts((prev) => ({
          ...prev,
          [key]: text,
        }));

        // Don't update Redux store with invalid text
      }
    },
    [debouncedUpdateText]
  );

  const handleSelectCandidateImage = useCallback(
    (pageNumber: number, bookImage: string) => {
      dispatch(
        editorActions.updatePageSelectedBookImage({
          pageNumber,
          bookImage,
        })
      );
    },
    []
  );

  return (
    <div className="space-y-8">
      <div className="bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700 rounded-lg p-4 mb-6 flex items-center">
        <div className="bg-amber-100 dark:bg-amber-800 p-2 rounded-full mr-3">
          <PlusCircle className="h-5 w-5 text-amber-600 dark:text-amber-300" />
        </div>
        <p className="text-amber-800 dark:text-amber-200 text-sm">
          You can now edit your story. Make your changes and click 'Let's finish
          your order' when you're done.
        </p>
      </div>

      {validationError && (
        <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 rounded-lg p-4 mb-6">
          <p className="text-red-800 dark:text-red-200 text-sm">
            {validationError}
          </p>
        </div>
      )}

      {editablePages.map((page) => (
        <div
          key={page.pageNumber}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden"
        >
          <div className="flex flex-col md:flex-row">
            {/* Page image */}
            <div className="w-full md:w-1/2 relative">
              {isPageProcessing(page) ? (
                <StoryPreviewLoader />
              ) : (
                <>
                  <div className="aspect-square md:aspect-auto md:h-full">
                    <img
                      src={page.imageUrl}
                      alt={`Page ${page.pageNumber} illustration`}
                      className="w-full h-full object-contain md:object-cover"
                    />
                  </div>
                  <EditorCandidateImages
                    candidateImages={page.candidateImages}
                    selectedImage={page.imageUrl}
                    onSelectImage={(image) =>
                      handleSelectCandidateImage(page.pageNumber, image)
                    }
                    className="absolute bottom-0 left-0 right-0 py-1 px-1.5 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm"
                  />
                </>
              )}
            </div>

            {/* Editable page text */}
            <div className="p-6 w-full">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
                <span className="bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm font-bold">
                  {page.pageNumber}
                </span>
                Page {page.pageNumber}
              </h3>

              <div className="space-y-3">
                {page.text.map((paragraph, paragraphIndex) => {
                  const currentText =
                    localTexts[`${page.pageNumber}-${paragraphIndex}`] ||
                    paragraph;
                  const characterCount = currentText.length;
                  const isOverLimit = characterCount > MAX_CHARACTERS;

                  return (
                    <div
                      key={`${page.pageNumber}-${paragraphIndex}`}
                      className="relative"
                    >
                      <TextArea
                        rows={3}
                        value={currentText}
                        onChange={(e) =>
                          handleTextChange(
                            page.pageNumber,
                            paragraphIndex,
                            e.target.value
                          )
                        }
                        className={`w-full p-3 border ${
                          isOverLimit
                            ? "border-red-500"
                            : "border-gray-300 dark:border-gray-600"
                        } rounded focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-white`}
                        helperText={`${characterCount}/${MAX_CHARACTERS} characters. Spaces and line breaks are allowed.`}
                        error={
                          isOverLimit
                            ? `Please keep text under ${MAX_CHARACTERS} characters`
                            : undefined
                        }
                      />
                      {/* {page.text.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            handleRemoveParagraph(
                              page.pageNumber,
                              paragraphIndex
                            )
                          }
                          className="absolute top-2 right-2 text-gray-400 hover:text-red-500 p-1 rounded-full bg-white dark:bg-gray-800 shadow-sm"
                          aria-label="Remove paragraph"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )} */}
                    </div>
                  );
                })}

                {/* <button
                  type="button"
                  onClick={() => handleAddParagraph(page.pageNumber)}
                  className="mt-2 text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center"
                >
                  <PlusCircle className="h-4 w-4 mr-1" />
                  Add Paragraph
                </button> */}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
