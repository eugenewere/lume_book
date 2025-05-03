import { BookCreationStep } from "../../components/features/StoryCreation/StoryCreationFlow";
import { BookCatalogue } from "../../models/bookCatalogue.model";
import { ChildProfile } from "../../types/child/child.types";

export interface FlowsState {
  bookCreation: BookCreationFlowState;
}

export interface BookCreationFlowState {
  active: boolean;
  selectedStoryId: number | null;
  currentStep?: BookCreationStep;
  childProfile?: ChildProfile;
}
