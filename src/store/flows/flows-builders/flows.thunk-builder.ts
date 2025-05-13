import { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { FlowsState } from "../flows.types";
import {
  uploadTemporaryImageThunkBuilder,
  uploadTemporaryImageThunk,
} from "./uploadTemporaryImageThunkBuilder";
import {
  updateUserChildProfileThunkBuilder,
  updateUserChildProfileThunk,
} from "./updateUserChildProfileThunkBuilder";
import {
  createUserChildProfileThunkBuilder,
  createUserChildProfileThunk,
} from "./createUserChildProfileThunkBuilder";

export const flowsThunkActionsBuilder = (
  builder: ActionReducerMapBuilder<FlowsState>
) => {
  uploadTemporaryImageThunkBuilder(builder);
  updateUserChildProfileThunkBuilder(builder);
  createUserChildProfileThunkBuilder(builder);
};

export const flowsThunkActions = {
  uploadTemporaryImageThunk,
  updateUserChildProfileThunk,
  createUserChildProfileThunk,
};
