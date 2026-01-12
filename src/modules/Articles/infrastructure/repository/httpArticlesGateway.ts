import { CreateArticleCommand } from '../../application/useCase/createArticle/CreateArticleCommand';
import { CreateArticleResponse } from '../../application/useCase/createArticle/CreateArticleResponse'
import { HttpClient } from "../../../../shared/request/http/HttpClient";
import { ArticlesGateway } from "../../gateway/ArticlesGateway"
import { ArticlesApiRoutes } from "../../application/routes/apiRoutes";

export class HttpArticlesGateway implements ArticlesGateway  {

    constructor(private client:HttpClient){}
    Articles(){
        return
    } 

 async createArticle(command:CreateArticleCommand): Promise< CreateArticleResponse > {
    const res = await this.client.post< CreateArticleResponse>(ArticlesApiRoutes.createArticle(),{body:command});
    return res
} }