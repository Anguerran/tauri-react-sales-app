

import{ createArticleLoading ,createArticleError,articleData } from './selectors'
import{ createArticleSlice } from './createArticleSlice'


export const createArticle ={

    selectors:{
       loading: createArticleLoading,
       error: createArticleError,
       article: articleData
    },
    actions:{
    ...createArticleSlice.actions
    }
}