import { PredictionStatus } from "../../enums/prediction.enum";
import { GeneratedPage, Order } from "../../models/order.model";
import { ChildProfile } from "../../types/child/child.types";
export interface EditorState {
  generatedPagesMap: GeneratedPageMap;
  order?: Order;
  childProfile?: ChildProfile;
  error: string | null;
  isGenerating: boolean;
  isGenerationComplete: boolean;
  bookPreviewModalInfo: BookPreviewModalInfo;
}

export type BookPreviewModalInfo = {
  isOpen: boolean;
};

export type GeneratedPageMap = Record<number, GeneratedPage>;
