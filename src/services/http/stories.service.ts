import { createManagedAxiosInstance } from "../instances";
import { getBaseURl } from "../../utils/api.utils";
import { buildGeneralApiInstanceConfig } from "../instances";
import { AxiosRequestConfig } from "axios";
import { GenerateStoryResponse } from "../../types/stories/generateStory.type";
import { GenerateStoryRequest } from "../../types/stories/generateStory.type";
import {
  GeneratePartialStoryWithAvatarRequest,
  GeneratePartialStoryWithAvatarResponse,
} from "../../types/stories/generatePartialStoryWithAvatar.type";
import {
  GenerateStoryCoverRequest,
  GenerateStoryCoverResponse,
} from "../../types/stories/generateStoryCover.type";
import { REQUEST_TIMEOUT } from "../../constants/request-timeout.constants";

const storiesHttpInstance = createManagedAxiosInstance(
  buildGeneralApiInstanceConfig(getBaseURl())
);

const generateStory = async (generateStoryRequest: GenerateStoryRequest) => {
  const formData = new FormData();

  // Add all regular data fields
  formData.append("childInfo", JSON.stringify(generateStoryRequest.childInfo));
  formData.append("bookId", generateStoryRequest.bookId);

  // Add the image file - assuming it's passed as a File object in the request
  if (generateStoryRequest.image) {
    formData.append("image", generateStoryRequest.image);
  }

  const options: AxiosRequestConfig = {
    url: "/stories/generate",
    method: "post",
    data: formData,
    timeout: 1000 * 60 * 5, // 5 minutes
  };

  const response =
    await storiesHttpInstance.managedRequest<GenerateStoryResponse>(options);
  return response;
};

const generateStoryCover = async (request: FormData) => {
  const options: AxiosRequestConfig = {
    url: "/stories/generateCoverImage",
    method: "post",
    data: request,
    timeout: 1000 * 60 * 5, // 5 minutes
  };

  const response =
    await storiesHttpInstance.managedRequest<GenerateStoryCoverResponse>(
      options
    );
  return response;
};

const controlledGenerateStoryCover = async (
  request: GenerateStoryCoverRequest
) => {
  const formData = new FormData();
  formData.append("image", request.image);
  formData.append("profileInfo", JSON.stringify(request.profileInfo));
  formData.append("storyId", request.storyId);

  const response = await generateStoryCover(formData);
  return response;
};

const generatePartialStoryWithAvatar = async (
  request: GeneratePartialStoryWithAvatarRequest
) => {
  const options: AxiosRequestConfig = {
    url: "/stories/generatePartialStoryWithAvatar",
    method: "post",
    data: request,
    timeout: REQUEST_TIMEOUT,
  };

  const response =
    await storiesHttpInstance.managedRequest<GeneratePartialStoryWithAvatarResponse>(
      options
    );
  return response;
};

export const storiesApiService = {
  generateStory,
  controlledGenerateStoryCover,
  generatePartialStoryWithAvatar,
};
