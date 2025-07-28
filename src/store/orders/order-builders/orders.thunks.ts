import {ActionReducerMapBuilder} from "@reduxjs/toolkit";
import {OrdersState} from "../orders.state.ts";
import {getOrdersThunkBuilder} from "./getOrdersThunkBuilder.ts";

export const editorThunkActionBuilder = (
    builder: ActionReducerMapBuilder<OrdersState>
) => {
    getOrdersThunkBuilder(builder);
}