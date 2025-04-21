import { AxiosRequestConfig } from "axios";
import { getBaseURl } from "../../utils/api.utils";
import {
  createManagedAxiosInstance,
  buildGeneralApiInstanceConfig,
} from "../instances";
import { LoginRequest, LoginResponse } from "../../types/auth/login.type";
import {
  VerifyOTPAndLoginRequest,
  VerifyOTPAndLoginResponse,
} from "../../types/auth/verifyOTPAndLogin.type";
import { LogoutResponse } from "../../types/auth/logout.type";
import { GetUserByTokenResponse } from "../../types/auth/getUserByToken.type";
import { VerifySessionResponse } from "../../types/auth/VerifySession.type";

const authHttpInstance = createManagedAxiosInstance(
  buildGeneralApiInstanceConfig(getBaseURl())
);

const login = async (data: LoginRequest) => {
  const options: AxiosRequestConfig = {
    url: "/auth/login",
    method: "post",
    data,
  };

  const response = await authHttpInstance.managedRequest<LoginResponse>(
    options
  );
  return response;
};

const verifyOTPAndLogin = async (data: VerifyOTPAndLoginRequest) => {
  const options: AxiosRequestConfig = {
    url: "/auth/verify-otp",
    method: "post",
    data,
  };

  const response =
    await authHttpInstance.managedRequest<VerifyOTPAndLoginResponse>(options);
  return response;
};

const logout = async () => {
  const options: AxiosRequestConfig = {
    url: "/auth/logout",
    method: "post",
  };

  const response = await authHttpInstance.managedRequest<LogoutResponse>(
    options
  );
  return response;
};

const googleAuthLogin = async () => {
  const options: AxiosRequestConfig = {
    url: "/auth/google",
    method: "get",
  };

  const response = await authHttpInstance.managedRequest(options);
  return response;
};

const getUserByToken = async () => {
  const options: AxiosRequestConfig = {
    url: "/auth/me",
    method: "get",
  };

  const response =
    await authHttpInstance.managedRequest<GetUserByTokenResponse>(options);
  return response;
};

const verifySession = async () => {
  const options: AxiosRequestConfig = {
    url: "/auth/verifySession",
    method: "get",
  };

  const response = await authHttpInstance.managedRequest<VerifySessionResponse>(
    options
  );
  return response;
};

export const authApiService = {
  login,
  verifyOTPAndLogin,
  logout,
  googleAuthLogin,
  getUserByToken,
  verifySession,
};
