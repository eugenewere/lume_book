import {
  createManagedAxiosInstance,
  buildGeneralApiInstanceConfig,
} from "../instances";
import { getBaseURl } from "../../utils/api.utils";
import { GetUserChildProfilesResponse } from "../../types/user/GetUserChildProfiles.type";
import { AxiosRequestConfig } from "axios";
import {
  SaveUserChildProfileRequest,
  SaveUserChildProfileResponse,
} from "../../types/user/SaveUserChildProfile.type";
import {
  UpdateUserChildProfileRequest,
  UpdateUserChildProfileResponse,
} from "../../types/user/UpdateUserChildProfile.type";
import {
  RemoveUserChildProfileRequest,
  RemoveUserChildProfileResponse,
} from "../../types/user/RemoveChildProfile.type";
import {
  UpdateChildProfileImageRequest,
  UpdateChildProfileImageResponse,
} from "../../types/user/UpdateChildProfileImage.type";
const userHttpInstance = createManagedAxiosInstance(
  buildGeneralApiInstanceConfig(getBaseURl())
);

const getUserChildProfiles = async (requestOptions?: AxiosRequestConfig) => {
  const options: AxiosRequestConfig = {
    url: "/users/childProfiles",
    method: "get",
    ...requestOptions,
  };

  const response =
    await userHttpInstance.managedRequest<GetUserChildProfilesResponse>(
      options
    );
  return response;
};

const controlledGetUserChildProfiles = async () => {
  const requestOptions: AxiosRequestConfig = {
    errorOptions: {
      ignoreDisplayingError: true,
    },
  };

  const response = await getUserChildProfiles(requestOptions);
  return response;
};

const saveUserChildProfile = async (request: FormData) => {
  const options: AxiosRequestConfig = {
    url: "/users/saveChildProfile",
    method: "post",
    data: request,
  };

  const response =
    await userHttpInstance.managedRequest<SaveUserChildProfileResponse>(
      options
    );
  return response;
};

const controlledSaveUserChildProfile = async (
  request: SaveUserChildProfileRequest
) => {
  const formData = new FormData();
  formData.append("childProfile", JSON.stringify(request.childProfile));
  formData.append("image", request.file);

  const response = await saveUserChildProfile(formData);
  return response;
};

const updateUserChildProfile = async (
  request: UpdateUserChildProfileRequest
) => {
  const options: AxiosRequestConfig = {
    url: "/users/updateChildProfile",
    method: "post",
    data: request,
  };

  const response =
    await userHttpInstance.managedRequest<UpdateUserChildProfileResponse>(
      options
    );
  return response;
};

const removeUserChildProfile = async (
  request: RemoveUserChildProfileRequest
) => {
  const options: AxiosRequestConfig = {
    url: "/users/removeChildProfile",
    method: "post",
    data: request,
  };

  const response =
    await userHttpInstance.managedRequest<RemoveUserChildProfileResponse>(
      options
    );
  return response;
};

const updateChildProfileImage = async (request: FormData) => {
  const options: AxiosRequestConfig = {
    url: "/users/updateChildProfileImage",
    method: "post",
    data: request,
  };

  const response =
    await userHttpInstance.managedRequest<UpdateChildProfileImageResponse>(
      options
    );
  return response;
};

const controlledUpdateChildProfileImage = async (
  request: UpdateChildProfileImageRequest
) => {
  const formData = new FormData();
  formData.append("childProfileId", request.childProfileId);
  formData.append("image", request.image);

  const response = await updateChildProfileImage(formData);
  return response;
};

export const userApiService = {
  getUserChildProfiles,
  saveUserChildProfile,
  updateUserChildProfile,
  controlledSaveUserChildProfile,
  removeUserChildProfile,
  controlledGetUserChildProfiles,
  controlledUpdateChildProfileImage,
};
