import { combineReducers } from "@reduxjs/toolkit";
import { createArticleSlice } from "../../modules/Articles/application/useCase/createArticle/slice/createArticleSlice";

export const rootReducer = combineReducers({
  [createArticleSlice.name]: createArticleSlice.reducer,

});
