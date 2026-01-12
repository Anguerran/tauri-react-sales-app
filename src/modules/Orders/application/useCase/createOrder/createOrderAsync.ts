
import { createAppAsyncThunk } from "../../../../../App/Store/createAppAsyncThunk";
import { CreateOrderResponse } from "./CreateOrderResponse"
import { CreateOrderCommand } from "./CreateOrderCommand"
import { OrdersApiRoutes } from "../../routes/apiRoutes"
export const createOrderAsync= createAppAsyncThunk< CreateOrderResponse,CreateOrderCommand>
    (
  OrdersApiRoutes.create_order(),
  async (CreateOrderCommand, { extra: { OrdersGateway}, rejectWithValue }) => {
    try {
      const res = await OrdersGateway.createOrder(CreateOrderCommand);
      return res;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);