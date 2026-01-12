import { CreateArticleCommand } from '../../application/useCase/createArticle/CreateArticleCommand';
import { CreateArticleResponse } from '../../application/useCase/createArticle/CreateArticleResponse'
import { HttpClient } from "../../../../shared/request/http/HttpClient";
import { ArticlesGateway } from "../../gateway/ArticlesGateway"
import { invoke } from "@tauri-apps/api/core"
import { ArticlesApiRoutes } from '../../application/routes/apiRoutes';
export class HttpArticlesGateway implements ArticlesGateway  {

    constructor(private client:HttpClient){}
    Articles(){
        return  this.client
    } 

 async createArticle(command:CreateArticleCommand): Promise< CreateArticleResponse > {
    alert("HttpArticlesGateway createArticle called")
    const res = await invoke<CreateArticleResponse>(ArticlesApiRoutes.createArticle(),  command )
    return  res
} }