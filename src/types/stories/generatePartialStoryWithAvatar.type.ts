import { ProfileInfo } from "../../models/childInfo.model";
import { Order } from "../../models/order.model";

export type GeneratePartialStoryWithAvatarRequest = {
  storyId: string;
  profileInfo: {
    originalChildImageUrl: string;
  } & ProfileInfo;
  coverImageUrl: string;
};

export type GeneratePartialStoryWithAvatarResponse = {
  order: Order;
};
