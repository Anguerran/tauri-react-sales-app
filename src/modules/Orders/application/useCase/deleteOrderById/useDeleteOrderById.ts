import { useCallback } from "react";
import { deleteOrderById } from './slice/selectorsActions'
import { DeleteOrderByIdCommand } from './DeleteOrderByIdCommand'
import { useAppAppDispatch, useAppSelector } from "../../../../../App/Store/hooks";
import { deleteOrderByIdAsync } from "./deleteOrderByIdAsync";



export const useDeleteOrderById = () => {
  const dispatch = useAppAppDispatch();
  const data = useAppSelector((state) =>
    deleteOrderById.selectors.orderDeleted(state)
  );
  const error = useAppSelector((state) => deleteOrderById.selectors.error(state));
  const loading = useAppSelector((state) =>
    deleteOrderById.selectors.loading(state)
  );

  const execute = useCallback(async (command:DeleteOrderByIdCommand) => {
    await dispatch(deleteOrderByIdAsync(command));
  }, [dispatch]);


  return {
    state: { data, loading, error },
    action: { execute },
  };
};