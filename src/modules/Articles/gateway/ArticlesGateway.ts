import { CreateArticleCommand } from "../application/useCase/createArticle/CreateArticleCommand";
import { CreateArticleResponse } from "../application/useCase/createArticle/CreateArticleResponse";

export interface ArticlesGateway {
    Articles:()=>void,
createArticle:(command:CreateArticleCommand)=>Promise<CreateArticleResponse> 
 }