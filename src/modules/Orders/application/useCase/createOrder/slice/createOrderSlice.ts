
import {
  createEntityAdapter,
  createSlice,
} from "@reduxjs/toolkit";
import { createOrderAsync } from "../createOrderAsync"
import { ErrorModel } from "../../../../../../shared/request/Error/AppError";
import { LoadingState } from "../../../../../../shared/request/loadingState/loadingState";
import { OrdersModel } from "../../../../model/OrdersModel";



export interface InitialState {
    loading:LoadingState,
    error?:ErrorModel,
  order?:OrdersModel
}

const initialState: InitialState={
    loading:LoadingState.idle,

}



export const createOrderSlice = createSlice({
    name:"createOrder_slice",
    initialState,
    reducers:{
        clearError:(state)=>{
            state.error = undefined
            state.loading = LoadingState.idle       
        },
    },
        extraReducers:(builder)=>{
            builder
            .addCase(createOrderAsync.pending,(state)=>{
                state.loading=LoadingState.pending
                state.error =undefined
            })
            .addCase(createOrderAsync.rejected,(state,action)=>{
                state.loading=LoadingState.failed
                state.error =action.payload as ErrorModel
            })
            .addCase(createOrderAsync.fulfilled,(state,action)=>{
                state.loading=LoadingState.success
                state.error = undefined
                state.order = action.payload
            })
        }
})