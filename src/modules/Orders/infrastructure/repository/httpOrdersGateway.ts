import { DeleteOrderByIdCommand } from '../../application/useCase/deleteOrderById/DeleteOrderByIdCommand';
import { DeleteOrderByIdResponse } from '../../application/useCase/deleteOrderById/DeleteOrderByIdResponse'
import { FindAllOrderByDateCommand } from '../../application/useCase/findAllOrderByDate/FindAllOrderByDateCommand';
import { FindAllOrderByDateResponse } from '../../application/useCase/findAllOrderByDate/FindAllOrderByDateResponse'
import { CreateOrderCommand } from "../../application/useCase/createOrder/CreateOrderCommand";
import { CreateOrderResponse } from "../../application/useCase/createOrder/CreateOrderResponse";
import { HttpClient } from "../../../../shared/request/http/HttpClient";
import { OrdersGateway } from "../../gateway/OrdersGateway";
import { OrdersApiRoutes } from "../../application/routes/apiRoutes";
import { invoke } from "@tauri-apps/api/core";

export class HttpOrdersGateway implements OrdersGateway {
  constructor(private client: HttpClient) {}
  Orders() {
    return this.client;
  }

  async createOrder(command: CreateOrderCommand): Promise<CreateOrderResponse> {
    const res = await invoke<CreateOrderResponse>(
      OrdersApiRoutes.create_order(),
      command
    );
    return res;
  } 

 async findAllOrderByDate(command:FindAllOrderByDateCommand): Promise< FindAllOrderByDateResponse > {
    const res = await invoke< FindAllOrderByDateResponse>(OrdersApiRoutes.findAllOrderByDate(),command);
    return res
} 

 async deleteOrderById(command:DeleteOrderByIdCommand): Promise< DeleteOrderByIdResponse > {
    const res = invoke< DeleteOrderByIdResponse>(OrdersApiRoutes.deleteOrderById(),command);
    return res
} 
 }