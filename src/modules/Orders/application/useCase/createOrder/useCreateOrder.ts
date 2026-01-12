import { useCallback } from "react";
import { createOrder } from "./slice/selectorsActions";
import { CreateOrderCommand } from "./CreateOrderCommand";
import {
  useAppAppDispatch,
  useAppSelector,
} from "../../../../../App/Store/hooks";
import { createOrderAsync } from "./createOrderAsync";

export const useCreateOrder = () => {
  const dispatch = useAppAppDispatch();
  const data = useAppSelector((state) => createOrder.selectors.order(state));
  const error = useAppSelector((state) => createOrder.selectors.error(state));
  const loading = useAppSelector((state) =>
    createOrder.selectors.loading(state)
  );

  const execute = useCallback(
    async (command: CreateOrderCommand) => {
      await dispatch(createOrderAsync(command));
    },
    [dispatch]
  );

  return {
    state: { data, loading, error },
    action: { execute },
  };
};
