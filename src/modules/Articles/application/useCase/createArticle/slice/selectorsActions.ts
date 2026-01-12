

import{ createArticleLoading ,createArticleError,createArticleAdapterSelector } from './selectors'
import{ createArticleSlice } from './createArticleSlice'


export const createArticle ={

    selectors:{
       loading: createArticleLoading,
       error: createArticleError,
       ...createArticleAdapterSelector
    },
    actions:{
    ...createArticleSlice.actions
    }
}