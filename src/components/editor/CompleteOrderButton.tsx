import React, { useCallback, useState } from "react";
import { BookPreview } from "./BookPreview";
import { EditableStoryContentExposedMethodsRef } from "./EditableStoryContent";
import { editorActions } from "../../store/editor/editor.actions";
import { useAppDispatch } from "../../store";
import {
  UpdateOrderStoryPagesRequest,
  UpdateOrderStoryPagesResponse,
} from "../../types/orders/updateOrderStoryPages.type";
import { ApiResponse } from "../../types/api-base";
import { editorSelectors } from "../../store/editor/editor.selectors";
import { useSelector } from "react-redux";
import { formatPagesFromGeneratedPagesMap } from "../../utils/story.utils";

interface CompleteOrderButtonProps {
  storyEditorRef: React.RefObject<EditableStoryContentExposedMethodsRef | null>;
}

export const CompleteOrderButton: React.FC<CompleteOrderButtonProps> = ({
  storyEditorRef,
}) => {
  const dispatch = useAppDispatch();
  const [showPreview, setShowPreview] = useState(false);
  const generatedPagesMap = useSelector(editorSelectors.generatedPagesMap);
  const orderId = useSelector(editorSelectors.orderId);

  const handlePreviewClick = useCallback(async () => {
    if (!orderId) return;

    const formData: UpdateOrderStoryPagesRequest = {
      orderId: orderId,
      storyPages: formatPagesFromGeneratedPagesMap(generatedPagesMap),
    };

    const response = (
      await dispatch(editorActions.updateOrderStoryPagesThunk(formData))
    ).payload as ApiResponse<UpdateOrderStoryPagesResponse>;

    if (!response.isSucceeded || !response.data) return;

    setShowPreview(true);
  }, [generatedPagesMap]);

  const handleClosePreview = useCallback(() => {
    setShowPreview(false);
  }, []);

  return (
    <>
      <button
        onClick={handlePreviewClick}
        className={
          "flex items-center gap-2 px-4 py-2 rounded-md transition-colors bg-purple-100 hover:bg-purple-200 dark:bg-purple-900/30 dark:hover:bg-purple-800/50 text-purple-700 dark:text-purple-300"
        }
        aria-label="Complete your order"
      >
        <>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-5 h-5 mr-2"
          >
            <path
              fillRule="evenodd"
              d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
              clipRule="evenodd"
            />
          </svg>
          <span>Let's finish your order</span>
        </>
      </button>

      {showPreview && <BookPreview onClose={handleClosePreview} />}
    </>
  );
};
