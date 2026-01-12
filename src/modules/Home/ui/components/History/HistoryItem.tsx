import { FC } from "react";
import { FaBox, FaShoppingBag, FaTrash } from "react-icons/fa";
type Props = {
  title: string;
  price: number;
  currency?: string;
};

export const HistoryItem: FC<Props> = (props) => {
  const { title, price, currency } = props;

  return (
    <div className="p-1 rounded-full border flex items-center border-blue-accent w-full justify-between">
      <div className="flex items-center justify-between w-full pr-4 gap-2">
        <div className="flex items-center gap-x-1 justify-center">
          <div className="bg-blue-primary text-white p-2 rounded-full ">
            <FaShoppingBag className="" />
          </div>
          <h4 className="italic">{title}</h4>
        </div>
        <span className="italic text-blue-secondary font-extrabold flex items-center gap-x-2.5">
          {" "}
          <FaBox /> {10} x {price} {currency}
        </span>
        <div className="flex gap-x-3  items-center">
          <h4>total: {"  "} </h4>
          <div className=" text-blue-secondary font-extrabold ">
            {10 * price} {currency}
          </div>
        </div>
      </div>
      <div className=" p-2 rounded-full text-white bg-red-500 font-bold btn-secondary">
        <FaTrash />
      </div>
    </div>
  );
};
