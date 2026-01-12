import { combineReducers } from "@reduxjs/toolkit";
import { createArticleSlice } from "../../modules/Articles/application/useCase/createArticle/slice/createArticleSlice";
import { createOrderSlice } from "../../modules/Orders/application/useCase/createOrder/slice/createOrderSlice";

export const rootReducer = combineReducers({
  [createArticleSlice.name]: createArticleSlice.reducer,
  [createOrderSlice.name]: createOrderSlice.reducer,

});
