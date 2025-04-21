import { Order } from "../../models/order.model";
import { ChildProfile } from "../../types/child/child.types";

export interface EditorState {
  order: Order | null;
  isLoading: boolean;
  error: string | null;
  childBookInfo: Partial<ChildBookInfo>;
}

export type ChildBookInfo = {
  childProfile: ChildProfile;
  generatedCoverImage: string;
  uploadedImageSrc: string;
  selectedStoryId: string;
};
