
import { HttpClient } from "../../shared/request/http/HttpClient";
import { Dependencies } from "./Dependencies";
import { HttpStatsGateway } from '../../modules/Stats/infrastructure/repository/httpStatsGateway';
import { HttpArticlesGateway } from "../../modules/Articles/infrastructure/repository/httpArticlesGateway";
const repository = new HttpClient();
export const extraArgument: Dependencies = {
  ArticlesGateway:new HttpArticlesGateway(repository),
  StatsGateway:new HttpStatsGateway(repository),

 };