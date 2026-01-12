import { HttpClient } from "../../../../shared/request/http/HttpClient";
import { StatsGateway } from "../../gateway/StatsGateway"
import { StatsApiRoutes } from "../../application/routes/apiRoutes";

export class HttpStatsGateway implements StatsGateway  {

    constructor(private client:HttpClient){}
    Stats(){
        return
    }
}