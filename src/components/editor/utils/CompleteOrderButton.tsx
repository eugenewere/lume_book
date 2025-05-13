import React, { useCallback } from "react";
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
import { editorActions } from "../../../store/editor/editor.actions";
import { cn } from "../../../utils/cn";

interface CompleteOrderButtonProps {
  className?: string;
}

export const CompleteOrderButton: React.FC<CompleteOrderButtonProps> = ({
  className,
}) => {
  const dispatch = useAppDispatch();
  const generatedPagesMap = useSelector(editorSelectors.generatedPagesMap);
  const orderId = useSelector(editorSelectors.orderId);
  const isGenerationComplete = useSelector(
    editorSelectors.isGenerationComplete
  );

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

    dispatch(editorActions.openBookPreviewModal());
  }, [generatedPagesMap, orderId]);

  const defaultButtonClass =
    "flex items-center gap-2 bg-purple-100 hover:bg-purple-200 dark:bg-purple-900/30 dark:hover:bg-purple-800/50 text-purple-700 dark:text-purple-300 disabled:bg-gray-100 disabled:hover:bg-gray-100 disabled:text-gray-400 disabled:dark:bg-gray-800/30 disabled:dark:hover:bg-gray-800/30 disabled:dark:text-gray-500";

  return (
    <button
      onClick={handlePreviewClick}
      disabled={!isGenerationComplete}
      className={cn(
        defaultButtonClass,
        "px-4 py-2 rounded-md transition-colors disabled:cursor-not-allowed",
        className
      )}
      aria-label="Complete your order"
    >
      <>
        <CheckIcon className="w-5 h-5 mr-2" />
        <span>Let's finish your order</span>
      </>
    </button>
  );
};
