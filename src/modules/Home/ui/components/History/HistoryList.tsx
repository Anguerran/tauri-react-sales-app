import { FC } from "react";
import { HistoryItem } from "./HistoryItem";
import { OrdersModel } from "../../../../Orders/model/OrdersModel";
import { kossamPrice } from "../../../../../App/Base";
import { useDeleteOrderById } from "../../../../Orders/application/useCase/deleteOrderById/useDeleteOrderById";

type Props = {
  orders: OrdersModel[];
};

export const HistoryList: FC<Props> = (props) => {
  const { orders } = props;
 const deleteOrderReq = useDeleteOrderById();
  return (
    <div className="space-y-2 h-[50svh] overflow-auto">
      {orders.map((order) => (
        <HistoryItem
        id={order.id}
        key={order.id}
          quantity={order.quantity}
          title={`Kossam Sachet`}
          currency="F"
          price={kossamPrice}
          onDelete={deleteOrderReq.action.execute}
        />
      ))}
    </div>
  );
};
