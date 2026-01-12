import { HttpClient } from "../../../../shared/request/http/HttpClient";
import { OrdersGateway } from "../../gateway/OrdersGateway"
import { OrdersApiRoutes } from "../../application/routes/apiRoutes";

export class HttpOrdersGateway implements OrdersGateway  {

    constructor(private client:HttpClient){}
    Orders(){
        return
    }
}