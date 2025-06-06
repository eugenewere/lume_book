import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { Card, CardBody, Spinner } from "../../ui";
import { Check } from "lucide-react";
import replicateSocketService from "../../../socketIO/replicate.socket.service";
import { StoryBatchProgress } from "../../../types/socket/index.type";
import { editorSelectors } from "../../../store/editor/editor.selectors";
import { useAppDispatch } from "../../../store";
import { editorActions } from "../../../store/editor/editor.actions";

export const GenerationStatus: React.FC = () => {
  const dispatch = useAppDispatch();
  const progress = useSelector(editorSelectors.generationProgress);

  useEffect(() => {
    replicateSocketService.generateStoryBatchProgress(
      (data: StoryBatchProgress) => {
        dispatch(editorActions.setGenerationProgress(data));
      }
    );

    return () => {
      replicateSocketService.removeStoryBatchProgressListener(() => {});
    };
  }, []);

  if (!progress) return null;

  const isGenerating = progress.status === "generating";
  const isComplete = progress.status === "completed";
  const isFailed = progress.status === "failed";
  const isCanceled = progress.status === "canceled";

  if (isGenerating) {
    const progressPercentage = Math.round(
      (progress.completedPages / progress.totalPages) * 100
    );

    return (
      <Card
        variant="filled"
        className="mb-4 bg-blue-100 dark:bg-blue-900 border-blue-200 dark:border-blue-800"
      >
        <CardBody className="p-4">
          <div className="text-center font-medium flex items-center justify-center text-blue-800 dark:text-blue-100">
            <Spinner size="sm" colorScheme="primary" className="mr-3" />
            Creating your {progress.type} story... {progressPercentage}%
            complete ({progress.completedPages}/{progress.totalPages} pages)
          </div>
        </CardBody>
      </Card>
    );
  }

  if (isComplete) {
    return (
      <Card
        variant="filled"
        className="mb-4 bg-green-100 dark:bg-green-900 border-green-200 dark:border-green-800"
      >
        <CardBody className="p-4">
          <div className="text-center font-medium flex items-center justify-center text-green-800 dark:text-green-100">
            <Check className="-ml-1 mr-3 h-5 w-5 text-green-600 dark:text-green-300" />
            Story generation complete!
          </div>
        </CardBody>
      </Card>
    );
  }

  if (isFailed) {
    return (
      <Card
        variant="filled"
        className="mb-4 bg-red-100 dark:bg-red-900 border-red-200 dark:border-red-800"
      >
        <CardBody className="p-4">
          <div className="text-center font-medium flex items-center justify-center text-red-800 dark:text-red-100">
            Story generation failed. Please try again.
          </div>
        </CardBody>
      </Card>
    );
  }

  if (isCanceled) {
    return (
      <Card
        variant="filled"
        className="mb-4 bg-yellow-100 dark:bg-yellow-900 border-yellow-200 dark:border-yellow-800"
      >
        <CardBody className="p-4">
          <div className="text-center font-medium flex items-center justify-center text-yellow-800 dark:text-yellow-100">
            Story generation was canceled.
          </div>
        </CardBody>
      </Card>
    );
  }

  return null;
};
