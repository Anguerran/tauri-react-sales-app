import { RootState } from "../../../../../../App/Store/Store";

export const createOrderLoading = (state: RootState) =>state.createOrder_slice.loading;
export const createOrderError = (state: RootState) =>state.createOrder_slice.error;
export const createdOrder = (state: RootState) => state.createOrder_slice.order;