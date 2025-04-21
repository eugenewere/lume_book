import { BookCatalogue } from "../../models/bookCatalogue.model";
import { ChildProfile } from "../../types/child/child.types";

export enum BookCreationStep {
  IDLE = "IDLE",
  CHILD_PROFILE = "CHILD_PROFILE",
  PHOTO_UPLOAD = "PHOTO_UPLOAD",
  STORY_SELECTION = "STORY_SELECTION",
  CUSTOMIZE_STORY = "CUSTOMIZE_STORY",
  CHECKOUT = "CHECKOUT",
}

export interface BookCreationFlowState {
  active: boolean;
  // childProfile: ChildProfile | null;
  // generatedChildImage: string | null;
  childImageUrl?: string;
  selectedStoryInfo: Partial<BookCatalogue> | null;
}

export interface FlowsState {
  bookCreation: BookCreationFlowState;
}
