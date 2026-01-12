
import {
  createEntityAdapter,
  createSlice,
} from "@reduxjs/toolkit";
import { deleteOrderByIdAsync } from "../deleteOrderByIdAsync"
import { ErrorModel } from "../../../../../../shared/request/Error/AppError";
import { LoadingState } from "../../../../../../shared/request/loadingState/loadingState";
import { OrdersModel } from "../../../../model/OrdersModel";



export interface InitialState {
    loading:LoadingState,
    error?:ErrorModel,
  orderDeleted?:OrdersModel,
}

const initialState: InitialState={
    loading:LoadingState.idle,

}



export const deleteOrderByIdSlice = createSlice({
    name:"deleteOrderById_slice",
    initialState,
    reducers:{
        clearError:(state)=>{
            state.error = undefined
            state.loading = LoadingState.idle       
        },
    },
        extraReducers:(builder)=>{
            builder
            .addCase(deleteOrderByIdAsync.pending,(state)=>{
                state.loading=LoadingState.pending
                state.error =undefined
            })
            .addCase(deleteOrderByIdAsync.rejected,(state,action)=>{
                state.loading=LoadingState.failed
                state.error =action.payload as ErrorModel
            })
            .addCase(deleteOrderByIdAsync.fulfilled,(state,action)=>{
                state.loading=LoadingState.success
                state.error = undefined
                state.orderDeleted = action.payload
            })
        }
})