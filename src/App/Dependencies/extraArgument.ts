
import { HttpClient } from "../../shared/request/http/HttpClient";
import { Dependencies } from "./Dependencies";
import { HttpArticlesGateway } from "../../modules/Articles/infrastructure/repository/httpArticlesGateway";
import { HttpOrdersGateway } from '../../modules/Orders/infrastructure/repository/httpOrdersGateway';
import { HttpStatsGateway } from "../../modules/Stats/infrastructure/repository/httpStatsGateway";
const repository = new HttpClient();
export const extraArgument: Dependencies = {
  ArticlesGateway:new HttpArticlesGateway(repository),
  StatsGateway:new HttpStatsGateway(repository),
  OrdersGateway:new HttpOrdersGateway(repository), 
 };