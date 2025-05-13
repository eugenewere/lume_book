import { ChildProfile } from "../child/child.types";

export type UpdateUserChildProfileRequest = {
  childProfile: ChildProfile;
};

export type UpdateUserChildProfileResponse = {} & ChildProfile;
