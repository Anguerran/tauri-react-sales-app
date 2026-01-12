import { useCreateArticle } from "../../../Articles/application/useCase/createArticle/useCreateArticle";
import { useCreateOrder } from "../../../Orders/application/useCase/createOrder/useCreateOrder";

export const useHomePage = () => {
  const createArticleReq = useCreateArticle()
  const createOrderReq = useCreateOrder()
  
  return { 
    request:{
      createArticleReq,
      createOrderReq
    }
   };
};
