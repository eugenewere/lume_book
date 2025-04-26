import { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { FlowsState } from "../flows.types";
import {
  uploadTemporaryImageThunkBuilder,
  uploadTemporaryImageThunk,
} from "./uploadTemporaryImageThunkBuilder";

export const flowsThunkActionsBuilder = (
  builder: ActionReducerMapBuilder<FlowsState>
) => {
  uploadTemporaryImageThunkBuilder(builder);
};

export const flowsThunkActions = {
  uploadTemporaryImageThunk,
};
