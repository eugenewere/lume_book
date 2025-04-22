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

export type ImageMetaData = {
  fileName?: string;
  type?: string;
  size?: number;
  lastModified?: number;
};

export interface UploadedImage extends ImageMetaData {
  src?: string;
}
