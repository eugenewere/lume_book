import { AxiosError } from "axios";
import store from "../store";
import {
  decrementLoaderCount,
  incrementLoaderCount,
} from "../store/global/global.reducer";
import {
  RequestErrorOptions,
  RequestLoaderOptions,
} from "../types/request-options.type";
import { uiActions } from "../store/ui/ui.actions";
import { APP_TOAST_DURATION } from "../constants/app.constants";

export const handleLoader = (
  loaderOptions?: RequestLoaderOptions,
  isIncrement: boolean = true
) => {
  if (loaderOptions?.ignore) return;

  if (isIncrement) {
    store.dispatch(incrementLoaderCount());
  } else {
    store.dispatch(decrementLoaderCount());
  }
};

export const handleError = (
  error: AxiosError,
  errorOptions?: RequestErrorOptions
) => {
  if (errorOptions?.ignoreDisplayingError) return;

  store.dispatch(
    uiActions.addToast({
      type: "error",
      message: createErrorMessage(error),
      duration: APP_TOAST_DURATION,
    })
  );
};
const createErrorMessage = (error: AxiosError) => {
  const errorMessage =
    error.response?.data &&
    typeof error.response.data === "object" &&
    "errorMessage" in error.response.data
      ? (error.response.data.errorMessage as string)
      : undefined;
  if (errorMessage) {
    return errorMessage;
  }

  return "An unknown error occurred";
};
