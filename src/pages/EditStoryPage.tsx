import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useAppDispatch } from "../store";
import { editorSelectors } from "../store/editor/editor.selectors";
import { MetaTags } from "../components/seo/MetaTags";
import { EditorError } from "../components/editor/EditorError";
import { EditorNoOrder } from "../components/editor/EditorNoOrder";
import { OrderInfoBar } from "../components/editor/OrderInfoBar";
import { BookInfo } from "../components/editor/BookInfo";
import { EditableStoryContent } from "../components/editor/EditableStoryContent";
import { EditorFooter } from "../components/editor/EditorFooter";
import { StoryEditorGuide } from "../components/editor/StoryEditorGuide";
import { editorActions } from "../store/editor/editor.actions";
import { useSocketImage } from "../hooks/useSocketImage";
import { GenerationStatus } from "../components/editor/GenerationStatus";

export const EditStoryPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const [hasVerified, setHasVerified] = useState(false);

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
      </div>
      <EditorFooter />
    </div>
  );
};
