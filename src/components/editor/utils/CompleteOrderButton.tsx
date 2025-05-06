import React, { useCallback, useState } from "react";
import { BookPreview } from "../book/BookPreview";
import { editorActions } from "../../../store/editor/editor.actions";
import { useAppDispatch } from "../../../store";
import {
  UpdateOrderStoryPagesRequest,
  UpdateOrderStoryPagesResponse,
} from "../../../types/orders/updateOrderStoryPages.type";
import { ApiResponse } from "../../../types/api-base";
import { editorSelectors } from "../../../store/editor/editor.selectors";
import { useSelector } from "react-redux";
import { formatPagesFromGeneratedPagesMap } from "../../../utils/story.utils";
import { CheckIcon } from "../../ui/icons";

interface CompleteOrderButtonProps {}

export const CompleteOrderButton: React.FC<CompleteOrderButtonProps> = () => {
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
          <CheckIcon className="w-5 h-5 mr-2" />
          <span>Let's finish your order</span>
        </>
      </button>

      {showPreview && <BookPreview onClose={handleClosePreview} />}
    </>
  );
};
