import React, { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useAppDispatch } from "../store";
import { editorSelectors } from "../store/editor/editor.selectors";
import { MetaTags } from "../components/seo/MetaTags";
import {
  EditorError,
  EditorNoOrder,
  OrderInfoBar,
  BookInfo,
  EditorFooter,
  StoryEditorGuide,
  GenerationStatus,
  BookPreview,
} from "../components/editor";
import { EditableStoryContent } from "../components/editor";
import { editorActions } from "../store/editor/editor.actions";
import { useSocketImage } from "../hooks/useSocketImage";
import {
  UpdateOrderStoryPagesRequest,
  UpdateOrderStoryPagesResponse,
} from "../types/orders/updateOrderStoryPages.type";
import { formatPagesFromGeneratedPagesMap } from "../utils/story.utils";
import { ApiResponse } from "../types/api-base";
import { ArrowRight } from "../components/ui/icons";

export const EditStoryPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const [hasVerified, setHasVerified] = useState(false);

  const isBookPreviewModalOpen = useSelector(
    editorSelectors.isBookPreviewModalOpen
  );
  const order = useSelector(editorSelectors.order);
  const error = useSelector(editorSelectors.error);
  const generatedPagesMap = useSelector(editorSelectors.generatedPagesMap);
  const isGenerating = useSelector(editorSelectors.isGenerating);
  const isGenerationComplete = useSelector(
    editorSelectors.isGenerationComplete
  );

  // Initialize socket for full image generation
  useSocketImage({
    type: "full",
  });

  useEffect(() => {
    if (!order || hasVerified) return;

    dispatch(
      editorActions.verifyPaymentAndGetFullStoryThunk({
        orderId: order._id,
      })
    );
    setHasVerified(true);
  }, [order, hasVerified]);

  const handlePreviewClick = useCallback(async () => {
    if (!order?._id) return;

    const formData: UpdateOrderStoryPagesRequest = {
      orderId: order._id,
      storyPages: formatPagesFromGeneratedPagesMap(generatedPagesMap),
    };

    const response = (
      await dispatch(editorActions.updateOrderStoryPagesThunk(formData))
    ).payload as ApiResponse<UpdateOrderStoryPagesResponse>;

    if (!response.isSucceeded || !response.data) return;

    dispatch(editorActions.openBookPreviewModal());
  }, [generatedPagesMap, order?._id]);

  const handleOpenBookPreview = useCallback(() => {
    dispatch(editorActions.openBookPreviewModal());
  }, []);

  if (error) {
    return <EditorError errorMessage={error} />;
  }
  if (!order) {
    return <EditorNoOrder />;
  }

  return (
    <div className="relative bg-blue-50 dark:bg-gray-900 min-h-screen pb-32">
      <MetaTags
        title={`Edit ${order.storyDetails.title}`}
        description={`Edit your personalized storybook featuring ${order.profileInfo.name}. Create a unique adventure with custom text and images.`}
        type="article"
        noIndex={false}
        image={order.storyDetails.pages?.[0]?.imageUrl}
      />
      <OrderInfoBar orderId={order._id} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <BookInfo />
        <div className="my-8">
          <StoryEditorGuide />
        </div>

        <GenerationStatus
          isGenerating={isGenerating}
          isGenerationComplete={isGenerationComplete}
          type="full"
        />

        <EditableStoryContent generatedPagesMap={generatedPagesMap} />

        <div className="flex justify-center mt-8 mb-6">
          <button
            onClick={handlePreviewClick}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-10 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 text-lg uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            disabled={!isGenerationComplete}
          >
            <span>Let's finish your order</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        {isBookPreviewModalOpen && <BookPreview />}
      </div>
      <EditorFooter />
    </div>
  );
};
