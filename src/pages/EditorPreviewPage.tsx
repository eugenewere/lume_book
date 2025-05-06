import React, { useCallback, useEffect, useMemo } from "react";
import { useSelector } from "react-redux";
import { editorSelectors } from "../store/editor/editor.selectors";
import { MetaTags } from "../components/seo/MetaTags";
import { EditorLoading } from "../components/editor/EditorLoading";
import { EditorError } from "../components/editor/EditorError";
import { EditorNoOrder } from "../components/editor/EditorNoOrder";
import { OrderInfoBar } from "../components/editor/OrderInfoBar";
import { BookInfo } from "../components/editor/BookInfo";
import { StoryContent } from "../components/editor/StoryContent/StoryContent";
import { EditorFooter } from "../components/editor/EditorFooter";
import { StoryEditorGuide } from "../components/editor/StoryEditorGuide";
import { useSocketImage } from "../hooks/useSocketImage";
import { useAppDispatch } from "../store";
import { generatePartialStoryThunk } from "../store/editor/editor.thunks";
import { GenerationStatus } from "../components/editor/GenerationStatus";

export const EditorPreviewPage: React.FC = () => {
  const order = useSelector(editorSelectors.order);
  const error = useSelector(editorSelectors.error);
  const generatedPagesMap = useSelector(editorSelectors.generatedPagesMap);
  const isGenerating = useSelector(editorSelectors.isGenerating);
  const isGenerationComplete = useSelector(
    editorSelectors.isGenerationComplete
  );
  const dispatch = useAppDispatch();

  // Initialize socket for preview image generation
  useSocketImage({
    type: "partial",
  });

  useEffect(() => {
    handlePartialStoryGenerated();
  }, []);

  const handlePartialStoryGenerated = useCallback(async () => {
    if (!order) return;

    dispatch(
      generatePartialStoryThunk({
        storyId: order.storyDetails.id,
        orderId: order._id,
      })
    );
  }, [order]);

  if (error) {
    return <EditorError errorMessage={error} />;
  }
  if (!order) {
    return <EditorNoOrder />;
  }

  return (
    <div className="relative bg-blue-50 dark:bg-gray-900 min-h-screen pb-32">
      <MetaTags
        title={`Preview ${order.storyDetails.title}`}
        description={`Preview your personalized storybook featuring ${order.profileInfo.name}. See your unique adventure with custom text and images.`}
        type="article"
        noIndex={true}
        image={order.storyDetails.pages[0].imageUrl}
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
          type="preview"
        />

        <StoryContent generatedPagesMap={generatedPagesMap} />
      </div>
      <EditorFooter />
    </div>
  );
};
