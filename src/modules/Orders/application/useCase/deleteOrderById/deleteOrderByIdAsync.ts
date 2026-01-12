
import { createAppAsyncThunk } from "../../../../../App/Store/createAppAsyncThunk";
import { DeleteOrderByIdResponse } from "./DeleteOrderByIdResponse"
import { DeleteOrderByIdCommand } from "./DeleteOrderByIdCommand"
import { OrdersApiRoutes } from "../../routes/apiRoutes"
export const deleteOrderByIdAsync= createAppAsyncThunk< DeleteOrderByIdResponse,DeleteOrderByIdCommand>
    (
  OrdersApiRoutes.deleteOrderById(),
  async (DeleteOrderByIdCommand, { extra: { OrdersGateway}, rejectWithValue }) => {
    try {
      const res = await OrdersGateway.deleteOrderById(DeleteOrderByIdCommand);
      return res;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);