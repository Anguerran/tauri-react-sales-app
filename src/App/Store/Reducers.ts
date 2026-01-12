import { combineReducers } from "@reduxjs/toolkit";
import { createArticleSlice } from "../../modules/Articles/application/useCase/createArticle/slice/createArticleSlice";
import { createOrderSlice } from "../../modules/Orders/application/useCase/createOrder/slice/createOrderSlice";
import { findAllOrderByDateSlice } from "../../modules/Orders/application/useCase/findAllOrderByDate/slice/findAllOrderByDateSlice";
import { deleteOrderByIdSlice } from "../../modules/Orders/application/useCase/deleteOrderById/slice/deleteOrderByIdSlice";
import { deleteOrderByIdSlice } from "../../modules/Orders/application/useCase/deleteOrderById/slice/deleteOrderByIdSlice";

export const rootReducer = combineReducers({
  [createArticleSlice.name]: createArticleSlice.reducer,
  [createOrderSlice.name]: createOrderSlice.reducer,
  [findAllOrderByDateSlice.name]: findAllOrderByDateSlice.reducer,
  [deleteOrderByIdSlice.name]: deleteOrderByIdSlice.reducer,
  [deleteOrderByIdSlice.name]: deleteOrderByIdSlice.reducer,

});
