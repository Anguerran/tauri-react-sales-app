import { RootState } from "../../../../../../App/Store/Store";

export const deleteOrderByIdLoading = (state: RootState) =>state.deleteOrderById_slice.loading;
export const deleteOrderByIdError = (state: RootState) =>state.deleteOrderById_slice.error;
export const  orderDeleted = (state: RootState) =>state.deleteOrderById_slice.orderDeleted; 