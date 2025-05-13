import { ChildProfile } from "../child/child.types";

export type GetUserChildProfilesResponse = {} & ChildProfile[];

export type GetUserChildProfilesRequest = {
  userId: string;
};
