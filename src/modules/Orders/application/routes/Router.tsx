import { RouteObject } from "react-router-dom";
import { AppStore } from "../../../../App/Store/Store";
import { OrdersPage } from '../../ui/components/OrdersPage'
import  { OrdersRoutes } from './routes'


//@ts-expect-error this line include unuse store variable it might be used late
export const OrdersRouter=(store:AppStore):RouteObject[]=>{
 return [ {
    path: OrdersRoutes.Orders(),
    element: < OrdersPage />

 } ] }