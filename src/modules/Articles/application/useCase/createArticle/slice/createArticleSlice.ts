
import {
  createEntityAdapter,
  createSlice,
} from "@reduxjs/toolkit";
import { createArticleAsync } from "../createArticleAsync"
import { ErrorModel } from "../../../../../../shared/request/Error/AppError";
import { LoadingState } from "../../../../../../shared/request/loadingState/loadingState";
import { ArticlesModel } from "@/modules/Articles/model/ArticlesModel";



export interface InitialState {
    loading:LoadingState,
    error?:ErrorModel,
    collection:{
        ids:string[],
        entities:Record<string,ArticlesModel>
    }
}

const initialState: InitialState={
    loading:LoadingState.idle,
    collection:{
        ids:[],
        entities:{}
    }
}


export const createArticleAdapter = createEntityAdapter<ArticlesModel>()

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
                 createArticleAdapter.setAll(state.collection,action.payload)
            })
        }
})