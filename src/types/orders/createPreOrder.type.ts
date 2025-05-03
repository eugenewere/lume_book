import { Order } from "../../models/order.model";
import { ChildProfile } from "../child/child.types";

export type CreatePreOrderRequest = {
  childProfile: ChildProfile;
  storyId: number;
  coverImageUrl: string;
};

export type CreatePreOrderResponse = {} & Order;
