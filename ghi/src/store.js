import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import { birdsApi } from './Components/api/birddexApi'
import userReducer from './Components/authUser/userSlice'
import listPositionReducer from "./Components/listPosition/listPositionSlice";

export const store = configureStore({
    reducer: {
        user: userReducer,
        listPosition: listPositionReducer,
        [birdsApi.reducerPath]: birdsApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware()
            .concat(birdsApi.middleware),
})

setupListeners(store.dispatch)
