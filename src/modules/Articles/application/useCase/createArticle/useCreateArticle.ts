import { useCallback } from "react";
import { createArticle } from "./slice/selectorsActions";
import { CreateArticleCommand } from "./CreateArticleCommand";
import {
  useAppAppDispatch,
  useAppSelector,
} from "../../../../../App/Store/hooks";
import { createArticleAsync } from "./createArticleAsync";

export const useCreateArticle = () => {
  const dispatch = useAppAppDispatch();
  const data = useAppSelector((state) =>
    createArticle.selectors.article(state)
  );
  const error = useAppSelector((state) => createArticle.selectors.error(state));
  const loading = useAppSelector((state) =>
    createArticle.selectors.loading(state)
  );

  const execute = useCallback(
    async (command: CreateArticleCommand) => {
      await dispatch(createArticleAsync(command));
    },
    [dispatch]
  );

  return {
    state: { data, loading, error },
    action: { execute },
  };
};
