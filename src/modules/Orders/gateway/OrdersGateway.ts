import { DeleteOrderByIdCommand } from "../application/useCase/deleteOrderById/DeleteOrderByIdCommand";
import { DeleteOrderByIdResponse } from "../application/useCase/deleteOrderById/DeleteOrderByIdResponse";


import { FindAllOrderByDateCommand } from "../application/useCase/findAllOrderByDate/FindAllOrderByDateCommand";
import { FindAllOrderByDateResponse } from "../application/useCase/findAllOrderByDate/FindAllOrderByDateResponse";

import { CreateOrderCommand } from "../application/useCase/createOrder/CreateOrderCommand";
import { CreateOrderResponse } from "../application/useCase/createOrder/CreateOrderResponse";

export interface OrdersGateway {
    Orders:()=>void,
createOrder:(command:CreateOrderCommand)=>Promise<CreateOrderResponse>
findAllOrderByDate:(command:FindAllOrderByDateCommand)=>Promise<FindAllOrderByDateResponse>
deleteOrderById:(command:DeleteOrderByIdCommand)=>Promise<DeleteOrderByIdResponse>
 }