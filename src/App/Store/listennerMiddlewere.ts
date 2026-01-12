import {
  addListener,
  createListenerMiddleware,
  TypedAddListener,
  TypedStartListening,
} from "@reduxjs/toolkit";
import { appDispatch, RootState } from "./Store";
import { Dependencies } from "../Dependencies/Dependencies";
import { orderMiddleware } from "../../modules/Orders/application/middlewares/orderMiddleware";

export const listenerMddlewere = createListenerMiddleware<
  RootState,
  appDispatch,
  Dependencies
>();

export type AppStartListening = TypedStartListening<
  RootState,
  appDispatch,
  Dependencies
>;

export const startAppListening =
  listenerMddlewere.startListening as AppStartListening;

export const addAppListener = addListener as TypedAddListener<
  RootState,
  appDispatch
>;

orderMiddleware(startAppListening);