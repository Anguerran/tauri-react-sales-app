

import{ findAllOrderByDateLoading ,findAllOrderByDateError,findAllOrderByDateAdapterSelector,allActiveOrdersTotalAmount } from './selectors'
import{ findAllOrderByDateSlice } from './findAllOrderByDateSlice'


export const findAllOrderByDate ={

    selectors:{
       loading: findAllOrderByDateLoading,
       allActiveOrdersTotalAmount: allActiveOrdersTotalAmount,
       error: findAllOrderByDateError,
       ...findAllOrderByDateAdapterSelector
    },
    actions:{
    ...findAllOrderByDateSlice.actions
    }
}