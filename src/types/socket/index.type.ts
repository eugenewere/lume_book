export type StoryBatchStatus =
  | "failed"
  | "canceled"
  | "generating"
  | "completed";

export type StoryBatchType = "cover" | "partial" | "full";

export type StoryBatchProgress = {
  type: StoryBatchType;
  status: StoryBatchStatus;
  completedPages: number;
  totalPages: number;
};
