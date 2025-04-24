import React, { useCallback, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { useAppDispatch } from "../store";
import { editorSelectors } from "../store/editor/editor.selectors";
import { generatePartialStoryThunk } from "../store/editor/editor.thunks";
import { GeneratePartialStoryWithAvatarRequest } from "../types/stories/generatePartialStoryWithAvatar.type";
import { MetaTags } from "../components/seo/MetaTags";

// Editor components
import { EditorLoading } from "../components/editor/EditorLoading";
import { EditorError } from "../components/editor/EditorError";
import { EditorNoOrder } from "../components/editor/EditorNoOrder";
import { OrderInfoBar } from "../components/editor/OrderInfoBar";
import { BookInfo } from "../components/editor/BookInfo";
import { StoryContent } from "../components/editor/StoryContent";
import {
  EditableStoryContent,
  EditableStoryContentExposedMethodsRef,
} from "../components/editor/EditableStoryContent";
import { EditorFooter } from "../components/editor/EditorFooter";
import { StoryEditorGuide } from "../components/editor/StoryEditorGuide";
import { editorActions } from "../store/editor/editor.actions";
import { ROUTES, SESSION_ID_KEY } from "../constants/app";

export const EditorPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const storyEditorRef = useRef<EditableStoryContentExposedMethodsRef>(null);

  const selectedStoryId = useSelector(editorSelectors.selectSelectedStoryId);
  const childBookInfo = useSelector(editorSelectors.selectChildBookInfo);
  const order = useSelector(editorSelectors.selectOrder);
  const isLoading = useSelector(editorSelectors.selectIsLoading);
  const error = useSelector(editorSelectors.selectError);
  const isPreviewMode = useSelector(editorSelectors.selectIsPreviewMode);

  const queryParams = new URLSearchParams(location.search);
  const sessionId = queryParams.get(SESSION_ID_KEY);

  useEffect(() => {
    if (!sessionId) {
      handlePartialStoryGenerated();
      return;
    }

    dispatch(
      editorActions.verifyPaymentAndGetFullStoryThunk({
        sessionId,
      })
    );
  }, []);

  const handlePartialStoryGenerated = useCallback(async () => {
    if (
      !childBookInfo.childProfile ||
      !selectedStoryId ||
      !childBookInfo.generatedCoverImage ||
      !childBookInfo.uploadedImageSrc
    ) {
      navigate(ROUTES.HOME);
      return;
    }

    const request: GeneratePartialStoryWithAvatarRequest = {
      storyId: selectedStoryId,
      profileInfo: {
        ...childBookInfo.childProfile,
        originalChildImageUrl: childBookInfo.uploadedImageSrc,
      },
      coverImageUrl: childBookInfo.generatedCoverImage,
    };

    dispatch(generatePartialStoryThunk(request));
  }, [childBookInfo, selectedStoryId]);

  // Loading state
  if (isLoading) {
    return <EditorLoading />;
  }

  // Error state
  if (error) {
    return <EditorError errorMessage={error} />;
  }

  // No order state
  if (!order) {
    return <EditorNoOrder />;
  }

  // Safety check for order and derive content pages for StoryContent component
  const storyPages = order?.storyDetails?.pages || [];
  const contentPages = storyPages.filter((page) => page.pageNumber !== 0);
  const isPaid = !isPreviewMode;

  // For SEO meta tags
  const bookTitle = order?.storyDetails?.title || "Adventure Book";
  const childName = order?.profileInfo?.name || "Child";
  const displayImageUrl =
    order?.storyDetails?.pages?.[0]?.imageUrl ||
    childBookInfo.generatedCoverImage ||
    "";

  return (
    <div className="relative bg-blue-50 dark:bg-gray-900 min-h-screen pb-32">
      <MetaTags
        title={`Edit ${bookTitle}`}
        description={`Edit your personalized storybook featuring ${childName}. Create a unique adventure with custom text and images.`}
        type="article"
        noIndex={isPreviewMode} // Don't index preview pages
        image={displayImageUrl}
      />
      <OrderInfoBar orderId={order._id} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <BookInfo storyEditorRef={storyEditorRef} />

        <div className="my-8">
          <StoryEditorGuide />
        </div>

        {isPaid ? (
          <EditableStoryContent
            ref={storyEditorRef}
            orderId={order._id}
            contentPages={contentPages}
          />
        ) : (
          <StoryContent
            isPreviewMode={true}
            contentPages={contentPages}
            totalPageCount={order.storyDetails.totalPageCount}
          />
        )}
      </div>

      <EditorFooter />
    </div>
  );
};
