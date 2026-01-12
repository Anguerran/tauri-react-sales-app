import { RootState } from "../../../../../../App/Store/Store";

export const createArticleLoading = (state: RootState) =>state.createArticle_slice.loading;
export const createArticleError = (state: RootState) =>state.createArticle_slice.error;
export const articleData = (state: RootState) => state.createArticle_slice.article
 
  