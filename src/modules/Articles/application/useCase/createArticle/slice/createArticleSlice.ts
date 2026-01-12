
import {
  createEntityAdapter,
  createSlice,
} from "@reduxjs/toolkit";
import { createArticleAsync } from "../createArticleAsync"
import { ErrorModel } from "../../../../../../shared/request/Error/AppError";
import { LoadingState } from "../../../../../../shared/request/loadingState/loadingState";
import { ArticlesModel } from "../../../../model/ArticlesModel";



export interface InitialState {
    loading:LoadingState,
    error?:ErrorModel,
 article?:ArticlesModel
}

const initialState: InitialState={
    loading:LoadingState.idle,
  
}



export const createArticleSlice = createSlice({
    name:"createArticle_slice",
    initialState,
    reducers:{
        clearError:(state)=>{
            state.error = undefined
            state.loading = LoadingState.idle       
        },
    },
        extraReducers:(builder)=>{
            builder
            .addCase(createArticleAsync.pending,(state)=>{
                state.loading=LoadingState.pending
                state.error =undefined
            })
            .addCase(createArticleAsync.rejected,(state,action)=>{
                state.loading=LoadingState.failed
                state.error =action.payload as ErrorModel
            })
            .addCase(createArticleAsync.fulfilled,(state,action)=>{
                state.loading=LoadingState.success
                state.error = undefined
                 state.article = action.payload
            })
        }
})