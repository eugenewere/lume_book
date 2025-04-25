import { ChildProfile } from "../../types/child/child.types";
import { Order } from "../../models/order.model";

export type GeneratePartialStoryWithAvatarRequest = {
  storyId: string;
  profileInfo: {
    originalChildImageUrl: string;
  } & ChildProfile;
  coverImageUrl: string;
};

export type GeneratePartialStoryWithAvatarResponse = {
  order: Order;
};
