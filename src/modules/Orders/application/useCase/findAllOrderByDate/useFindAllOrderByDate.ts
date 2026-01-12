import { useCallback, useEffect } from "react";
import { findAllOrderByDate } from "./slice/selectorsActions";
import { FindAllOrderByDateCommand } from "./FindAllOrderByDateCommand";
import {
  useAppAppDispatch,
  useAppSelector,
} from "../../../../../App/Store/hooks";
import { findAllOrderByDateAsync } from "./findAllOrderByDateAsync";
import { da } from "zod/v4/locales";

export const useFindAllOrderByDate = (date: string) => {
  const dispatch = useAppAppDispatch();
  const data = useAppSelector((state) =>
    findAllOrderByDate.selectors.selectAll(state)
  );
  const error = useAppSelector((state) =>
    findAllOrderByDate.selectors.error(state)
  );
  const loading = useAppSelector((state) =>
    findAllOrderByDate.selectors.loading(state)
  );

  const execute = useCallback(
    async (command: FindAllOrderByDateCommand) => {
      await dispatch(findAllOrderByDateAsync(command));
    },
    [dispatch]
  );

  useEffect(() => {
    execute({ searchDate: date });
  }, [date]);

  return {
    state: { data, loading, error },
    action: { execute },
  };
};
