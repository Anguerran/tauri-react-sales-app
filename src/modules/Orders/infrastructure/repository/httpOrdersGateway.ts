import { CreateOrderCommand } from "../../application/useCase/createOrder/CreateOrderCommand";
import { CreateOrderResponse } from "../../application/useCase/createOrder/CreateOrderResponse";
import { HttpClient } from "../../../../shared/request/http/HttpClient";
import { OrdersGateway } from "../../gateway/OrdersGateway";
import { OrdersApiRoutes } from "../../application/routes/apiRoutes";
import { invoke } from "@tauri-apps/api/core";

export class HttpOrdersGateway implements OrdersGateway {
  constructor(private client: HttpClient) {}
  Orders() {
    return;
  }

  async createOrder(command: CreateOrderCommand): Promise<CreateOrderResponse> {
    const res = await invoke<CreateOrderResponse>(
      OrdersApiRoutes.create_order(),
      command
    );
    return res;
  }
}
