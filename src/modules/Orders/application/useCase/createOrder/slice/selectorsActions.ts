

import{ createOrderLoading ,createOrderError,createdOrder } from './selectors'
import{ createOrderSlice } from './createOrderSlice'


export const createOrder ={

    selectors:{
       loading: createOrderLoading,
       error: createOrderError,
       order: createdOrder
    },
    actions:{
    ...createOrderSlice.actions
    }
}