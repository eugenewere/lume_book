import { LoggedInUser } from "../../models/user.model";

export type VerifyOTPAndLoginRequest = {
  otp: string;
  userId: string;
};

export type VerifyOTPAndLoginResponse = {
  user: LoggedInUser;
  token: IToken;
};

type IToken = {
  accessToken: string;
  refreshToken: string;
};
