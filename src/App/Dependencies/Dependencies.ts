import { ArticlesGateway } from '../../modules/Articles/gateway/ArticlesGateway';
import { OrdersGateway } from '../../modules/Orders/gateway/OrdersGateway';
import { StatsGateway } from '../../modules/Stats/gateway/StatsGateway';

export interface Dependencies {
  ArticlesGateway: ArticlesGateway,
  OrdersGateway: OrdersGateway, 
  StatsGateway: StatsGateway
 }