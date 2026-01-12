import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { findAllOrderByDateAsync } from "../findAllOrderByDateAsync";
import { ErrorModel } from "../../../../../../shared/request/Error/AppError";
import { LoadingState } from "../../../../../../shared/request/loadingState/loadingState";
import { OrdersModel } from "../../../../model/OrdersModel";
import { kossamPrice } from "../../../../../../App/Base";

export interface InitialState {
  loading: LoadingState;
  error?: ErrorModel;
  activeListTotalAmount: number;
  collection: {
    ids: number[];
    entities: Record<string, OrdersModel>;
  };
}

const initialState: InitialState = {
  loading: LoadingState.idle,
  activeListTotalAmount: 0,

  collection: {
    ids: [],
    entities: {},
  },
};

export const findAllOrderByDateAdapter = createEntityAdapter<OrdersModel>();

export const findAllOrderByDateSlice = createSlice({
  name: "findAllOrderByDate_slice",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = undefined;
      state.loading = LoadingState.idle;
    },
    addOne: (state, action: PayloadAction<OrdersModel>) => {
      findAllOrderByDateAdapter.addOne(state.collection, action.payload);
        state.activeListTotalAmount += action.payload.quantity * kossamPrice;
    },
    deleteOne: (state, action: PayloadAction<number>) => {
      findAllOrderByDateAdapter.removeOne(state.collection, action.payload);
      state.activeListTotalAmount = state.collection.ids.reduce(
        (total, id) =>
          total + (state.collection.entities[id]?.quantity ?? 0) * kossamPrice,
        0
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(findAllOrderByDateAsync.pending, (state) => {
        state.loading = LoadingState.pending;
        state.error = undefined;
      })
      .addCase(findAllOrderByDateAsync.rejected, (state, action) => {
        state.loading = LoadingState.failed;
        state.error = action.payload as ErrorModel;
      })
      .addCase(findAllOrderByDateAsync.fulfilled, (state, action) => {
        state.loading = LoadingState.success;
        state.error = undefined;
        findAllOrderByDateAdapter.setAll(state.collection, action.payload);
        state.activeListTotalAmount = action.payload.reduce(
          (total, order) => total + order.quantity * kossamPrice,
          0
        );
      });
  },
});
