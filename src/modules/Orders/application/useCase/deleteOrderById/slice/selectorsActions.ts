

import{ deleteOrderByIdLoading ,deleteOrderByIdError,orderDeleted } from './selectors'
import{ deleteOrderByIdSlice } from './deleteOrderByIdSlice'


export const deleteOrderById ={

    selectors:{
       loading: deleteOrderByIdLoading,
       error: deleteOrderByIdError,
         orderDeleted: orderDeleted
    },
    actions:{
    ...deleteOrderByIdSlice.actions
    }
}