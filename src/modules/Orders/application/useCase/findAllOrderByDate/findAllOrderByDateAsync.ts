
import { createAppAsyncThunk } from "../../../../../App/Store/createAppAsyncThunk";
import { FindAllOrderByDateResponse } from "./FindAllOrderByDateResponse"
import { FindAllOrderByDateCommand } from "./FindAllOrderByDateCommand"
import { OrdersApiRoutes } from "../../routes/apiRoutes"
export const findAllOrderByDateAsync= createAppAsyncThunk< FindAllOrderByDateResponse,FindAllOrderByDateCommand>
    (
  OrdersApiRoutes.findAllOrderByDate(),
  async (FindAllOrderByDateCommand, { extra: { OrdersGateway}, rejectWithValue }) => {
    try {
      const res = await OrdersGateway.findAllOrderByDate(FindAllOrderByDateCommand);
      return res;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);