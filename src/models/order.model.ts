import { ChildProfile } from "../types/child/child.types";

export type Order = {
  _id: string;
  userId: string;
  stripeSessionId?: string;
  paymentId?: string;
  status: string;
  createdAt?: Date;
  updatedAt?: Date;
  priceTierType: string;
  requiresPickup?: boolean;
  storyDetails: StoryDetails;
  profileInfo: ChildProfile;
};

export type GeneratedPage = {
  imageUrl: string;
  pageNumber: number;
  text: string[];
  imagePrompt: string;
  candidateImages: string[];
};

export type StoryDetails = {
  id: number;
  title: string;
  previewMode: boolean;
  totalPageCount: number;
  pages: GeneratedPage[];
};
