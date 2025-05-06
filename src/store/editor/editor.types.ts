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
}

export type GeneratedPageMap = Record<number, GeneratedPage>;

// export type IntendedPage = {
//   selectedBookImage: string;
//   candidateImages: string[];
//   status: PredictionStatus;
//   text: string[];
// };
