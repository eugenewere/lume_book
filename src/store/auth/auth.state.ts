import { LoggedInUser } from "../../models/user.model";

export interface AuthState {
  isAuthenticated: boolean;
  user: LoggedInUser | null;
}
