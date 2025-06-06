import { GeneratedSocketPage } from "../../hooks/useSocketImage";
import { Order } from "../../models/order.model";
import { ChildProfile } from "../../types/child/child.types";
import { StoryBatchProgress } from "../../types/socket/index.type";

export interface EditorState {
  generatedPagesMap: GeneratedPageMap;
  order?: Order;
  childProfile?: ChildProfile;
  generationProgress: StoryBatchProgress | null;
  bookPreviewModalInfo: BookPreviewModalInfo;
}

export type BookPreviewModalInfo = {
  isOpen: boolean;
};

export type GeneratedPageMap = Record<number, GeneratedSocketPage>;
