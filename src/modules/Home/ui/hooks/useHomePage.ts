import { useCreateArticle } from "../../../Articles/application/useCase/createArticle/useCreateArticle";

export const useHomePage = () => {
  const createArticleReq = useCreateArticle()
  
  return { 
    request:{
      createArticleReq
    }
   };
};
