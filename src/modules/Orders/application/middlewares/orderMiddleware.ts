import { AppStartListening } from "../../../../App/Store/listennerMiddlewere";
import { createOrderAsync } from "../useCase/createOrder/createOrderAsync";
import { deleteOrderByIdAsync } from "../useCase/deleteOrderById/deleteOrderByIdAsync";
import { findAllOrderByDate } from "../useCase/findAllOrderByDate/slice/selectorsActions";

export const orderMiddleware = (listenner: AppStartListening) => {
  listenner({
    actionCreator: createOrderAsync.fulfilled,
    effect: async (action, listenerApi) => {
      listenerApi.dispatch(findAllOrderByDate.actions.addOne(action.payload));
    },
  });
  listenner({
    actionCreator: deleteOrderByIdAsync.fulfilled,
    effect: async (action, listenerApi) => {
      listenerApi.dispatch(
        findAllOrderByDate.actions.deleteOne(action.payload.id)
      );
    },
  });
};
