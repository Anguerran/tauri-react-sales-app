import { HttpClient } from "../../../../shared/request/http/HttpClient";
import { StatsGateway } from "../../gateway/StatsGateway"

export class HttpStatsGateway implements StatsGateway  {

    constructor(private client:HttpClient){}
    Stats(){
        return this.client
    }
}