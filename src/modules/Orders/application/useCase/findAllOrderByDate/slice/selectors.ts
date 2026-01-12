import { RootState } from "../../../../../../App/Store/Store";
import { findAllOrderByDateAdapter } from "./findAllOrderByDateSlice";

export const findAllOrderByDateLoading = (state: RootState) =>state.findAllOrderByDate_slice.loading;
export const findAllOrderByDateError = (state: RootState) =>state.findAllOrderByDate_slice.error;
export const allActiveOrdersTotalAmount = (state: RootState) =>state.findAllOrderByDate_slice.activeListTotalAmount;

export const findAllOrderByDateAdapterSelector = findAllOrderByDateAdapter.getSelectors<RootState>(
    (state) => state.findAllOrderByDate_slice.collection
  )