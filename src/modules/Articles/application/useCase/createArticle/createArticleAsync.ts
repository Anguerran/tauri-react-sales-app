
import { createAppAsyncThunk } from "../../../../../App/Store/createAppAsyncThunk";
import { CreateArticleResponse } from "./CreateArticleResponse"
import { CreateArticleCommand } from "./CreateArticleCommand"
import { ArticlesApiRoutes } from "../../routes/apiRoutes"
export const createArticleAsync= createAppAsyncThunk< CreateArticleResponse,CreateArticleCommand>
    (
  ArticlesApiRoutes.createArticle(),
  async (CreateArticleCommand, { extra: { ArticlesGateway}, rejectWithValue }) => {
    try {
      const res = await ArticlesGateway.createArticle(CreateArticleCommand);
      return res;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);