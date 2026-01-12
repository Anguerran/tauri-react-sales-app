import { RouteObject } from "react-router-dom";
import { AppStore } from "../../../../App/Store/Store";
import { ArticlesPage } from '../../ui/components/ArticlesPage'
import  { ArticlesRoutes } from './routes'


//@ts-expect-error this line include unuse store variable it might be used late
export const ArticlesRouter=(store:AppStore):RouteObject[]=>{
 return [ {
    path: ArticlesRoutes.Articles(),
    element: < ArticlesPage />

 } ] }