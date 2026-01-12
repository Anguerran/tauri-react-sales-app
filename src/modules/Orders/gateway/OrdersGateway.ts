import { CreateOrderCommand } from "../application/useCase/createOrder/CreateOrderCommand";
import { CreateOrderResponse } from "../application/useCase/createOrder/CreateOrderResponse";

export interface OrdersGateway {
    Orders:()=>void,
createOrder:(command:CreateOrderCommand)=>Promise<CreateOrderResponse> 
 }