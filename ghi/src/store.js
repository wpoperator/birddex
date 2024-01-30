import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import userReducer from './Components/authUser/userSlice'
import { birdsApi } from './Components/api/birddexApi'

export const store = configureStore({
    reducer: {
        user: userReducer,
        [birdsApi.reducerPath]: birdsApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware()
            .concat(birdsApi.middleware),
})

setupListeners(store.dispatch)
