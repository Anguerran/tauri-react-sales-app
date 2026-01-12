import { RootState } from "../../../../../../App/Store/Store";
import { createArticleAdapter } from "./createArticleSlice";

export const createArticleLoading = (state: RootState) =>state.createArticle_slice.loading;
export const createArticleError = (state: RootState) =>state.createArticle_slice.error;
export const createArticleAdapterSelector = createArticleAdapter.getSelectors<RootState>(
    (state) => state.createArticle_slice.collection
  )