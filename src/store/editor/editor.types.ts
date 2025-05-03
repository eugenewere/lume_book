import { PredictionStatus } from "../../enums/prediction.enum";
import { Order } from "../../models/order.model";
import { ChildProfile } from "../../types/child/child.types";
export interface EditorState {
  generatedPagesMap: GeneratedPageMap;
  order?: Order;
  childProfile?: ChildProfile;
  isLoading: boolean;
  error: string | null;
}

export type GeneratedPageMap = Record<number, IntendedPage>;

export type IntendedPage = {
  selectedBookImage: string;
  candidateImages: string[];
  status: PredictionStatus;
  text: string[];
};
