import { ChildProfile } from "../child/child.types";

export type SaveUserChildProfileRequest = {
  childProfile: ChildProfile;
  file: File;
};

export type SaveUserChildProfileResponse = {};
