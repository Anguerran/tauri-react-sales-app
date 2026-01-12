 import { useStatsPage } from "../hooks/useStatsPage"

export const StatsPage=()=>{

const {states,actions} = useStatsPage()

console.log(states,actions)

    return <div>
        Stats
    </div>
}