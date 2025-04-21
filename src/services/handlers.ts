import store from "../store";
import {
  decrementLoaderCount,
  incrementLoaderCount,
} from "../store/global/global.reducer";
import { RequestLoaderOptions } from "../types/request-options.type";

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
