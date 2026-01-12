import dayjs from "dayjs";
import { useCreateArticle } from "../../../Articles/application/useCase/createArticle/useCreateArticle";
import { useCreateOrder } from "../../../Orders/application/useCase/createOrder/useCreateOrder";
import { useFindAllOrderByDate } from "../../../Orders/application/useCase/findAllOrderByDate/useFindAllOrderByDate";
import { useState } from "react";


export const useHomePage = () => {
  const createArticleReq = useCreateArticle();
  const [date, setDate] = useState<string>(dayjs().format("YYYY-MM-DD"));
  const createOrderReq = useCreateOrder();
  const findAllOrderByDateReq = useFindAllOrderByDate(date);
 
  return {
    request: {
      createArticleReq,
      createOrderReq,
      findAllOrderByDateReq,
    },
    actions: {
      setDate,
    },
    states: {
      date,
    },
  };
};
