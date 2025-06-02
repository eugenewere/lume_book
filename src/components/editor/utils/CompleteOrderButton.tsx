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
import { Button } from "../../ui";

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

  return (
    <Button
      onClick={handlePreviewClick}
      disabled={!isGenerationComplete}
      variant="solid"
      colorScheme="secondary"
      leftIcon={<CheckIcon className="w-5 h-5" />}
      className={className}
      aria-label="Complete your order"
    >
      Let's finish your order
    </Button>
  );
};
