import { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { AppConfigState } from "./appConfig.state";
import {
  initialAppConfigThunkBuilder,
  initialAppConfigThunk,
} from "./appConfig-builders.ts/initialAppConfigThunkBuilder";

export const appConfigThunkActionsBuilder = (
  builder: ActionReducerMapBuilder<AppConfigState>
) => {
  initialAppConfigThunkBuilder(builder);
};

export const appConfigThunkActions = {
  initialAppConfigThunk,
};
