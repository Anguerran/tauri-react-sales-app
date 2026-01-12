 import { useArticlesPage } from "../hooks/useArticlesPage"

export const ArticlesPage=()=>{

const {states,actions} = useArticlesPage()

console.log(states,actions)

    return <div>
        Articles
    </div>
}