export type UpdateChildProfileImageRequest = {
  childProfileId: string;
  image: File;
};

export type UpdateChildProfileImageResponse = {
  childProfileId: string;
  originalChildImageUrl: string;
};
