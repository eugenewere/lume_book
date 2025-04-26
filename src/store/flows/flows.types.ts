import { BookCreationStep } from "../../components/features/StoryCreation/StoryCreationFlow";
import { BookCatalogue } from "../../models/bookCatalogue.model";
import { ChildProfile } from "../../types/child/child.types";

export interface FlowsState {
  bookCreation: BookCreationFlowState;
}

export interface BookCreationFlowState {
  active: boolean;
  selectedStoryInfo: Pick<BookCatalogue, "id"> | null;
  currentStep?: BookCreationStep;
  childProfile?: ChildProfile;
  uploadedImage?: UploadedImage;
}

export interface UploadedImage {
  url: string;
  imageId: string;
}
