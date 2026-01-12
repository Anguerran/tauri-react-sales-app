import { RouteObject } from "react-router-dom";
import { AppStore } from "../../../../App/Store/Store";
import { StatsPage } from '../../ui/components/StatsPage'
import  { StatsRoutes } from './routes'


//@ts-expect-error this line include unuse store variable it might be used late
export const StatsRouter=(store:AppStore):RouteObject[]=>{
 return [ {
    path: StatsRoutes.Stats(),
    element: < StatsPage />

 } ] }