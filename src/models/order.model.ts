import { ProfileInfo } from "./childInfo.model";

export type Order = {
  _id: string;
  userId: string;
  stripeSessionId?: string;
  paymentId?: string;
  status: string;
  createdAt?: Date;
  updatedAt?: Date;
  priceTierType: string;
  storyDetails: StoryDetails;
  profileInfo: {
    originalChildImageUrl: string;
  } & ProfileInfo;
};

export type GeneratedPage = {
  imageUrl: string;
  pageNumber: number;
  text: string[];
  imagePrompt: string;
};

export type StoryDetails = {
  id: number;
  title: string;
  previewMode: boolean;
  totalPageCount: number;
  pages: GeneratedPage[];
};
