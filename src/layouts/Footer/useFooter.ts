import { useAppSelector } from "../../App/Store/hooks";
import { findAllOrderByDate } from "../../modules/Orders/application/useCase/findAllOrderByDate/slice/selectorsActions";

export const useFooter = () => {
  const activeListTotalAmount = useAppSelector((state) =>
    findAllOrderByDate.selectors.allActiveOrdersTotalAmount(state)
  );
  return {
    states:{activeListTotalAmount}
  };
};
