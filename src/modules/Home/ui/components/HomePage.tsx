import { FaPlus, FaShoppingBag } from "react-icons/fa";
import { useHomePage } from "../hooks/useHomePage";
import { AddButton } from "./History/AddButton";
import { Filter } from "./History/Filter";
import { HistoryList } from "./History/HistoryList";
export const HomePage = () => {
  const { request, actions, states } = useHomePage();
  return (
    <div className="pb-2 uppercase ">
      <h5 className="underline">Historique de vente de Kossam</h5>
      <div className="grid grid-cols-5 duration-300 ease-linear gap-x-3 h-full">
        <div className="col-span-3  w-full ">
          <div className="border-b mb-4 justify-between p-2 flex">
            <h3>Historique</h3>
            <div className="flex items-center gap-2">
              <FaShoppingBag className="text-blue-accent" />
              <h2>Kossam</h2>
              <div
                onClick={() => {
                  request.createArticleReq.action.execute({
                    description: "Kossam",
                    designation: "Kossam Sachet",
                    price: 50,
                  });
                }}
                className="bg-blue-secondary p-2 hover:bg-blue-accent rounded-full"
              >
                <FaPlus className="text-white" />
              </div>
            </div>
          </div>
          <div className="border border-blue-primary p-4 rounded-2xl">
            <div className="">
              <Filter handleChange={actions.setDate} value={states.date} />
            </div>
            <hr className="my-4 border-blue-primary" />
            <HistoryList orders={request.findAllOrderByDateReq.state.data} />
          </div>
        </div>
        <div className="col-span-2">
          <div className=" flex flex-wrap overflow-y-auto max-h-[72svh]   justify-center gap-4">
            {quantity.map((qty, index) => (
              <AddButton
                onClick={() =>
                  request.createOrderReq.action.execute({
                    targetArticleId: 4,
                    qty: qty,
                  })
                }
                key={index}
                price={qty * 50}
                quantity={qty}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
const quantity = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
