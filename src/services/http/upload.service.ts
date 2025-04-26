import { createManagedAxiosInstance } from "../instances";
import { getBaseURl } from "../../utils/api.utils";
import { buildGeneralApiInstanceConfig } from "../instances";
import { AxiosRequestConfig } from "axios";
import { UploadTempFileResponse } from "../../types/upload/uploadTempFile.type";

const uploadHttpInstance = createManagedAxiosInstance(
  buildGeneralApiInstanceConfig(getBaseURl())
);

const uploadTempFile = async (formData: FormData) => {
  const options: AxiosRequestConfig = {
    url: "/upload/temporary",
    method: "post",
    data: formData,
  };

  const response =
    await uploadHttpInstance.managedRequest<UploadTempFileResponse>(options);
  return response;
};

const controlledUploadTempFile = async (file: File) => {
  const formData = new FormData();
  formData.append("image", file);

  const response = await uploadTempFile(formData);
  return response;
};

export const uploadApiService = {
  uploadTempFile,
  controlledUploadTempFile,
};
