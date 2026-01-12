 import { useOrdersPage } from "../hooks/useOrdersPage"

export const OrdersPage=()=>{

const {states,actions} = useOrdersPage()

console.log(states,actions)

    return <div>
        Orders
    </div>
}