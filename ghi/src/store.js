import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { birdsApi } from './Components/birds/birds';
// import sightingsReducer from '../features/sightings/sightingsSlice';
import { picsumApi } from './Components/picsum_api/picsumApi';


export const store = configureStore({
    reducer: {
        // authUser
        [birdsApi.reducerPath]: birdsApi.reducer,
        // sightings

        // [picsumApi.reducerPath]: picsumApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(birdsApi.middleware),

    // middleware: (getDefaultMiddleware) =>
    //     getDefaultMiddleware().concat(picsumApi.middleware),
})

setupListeners(store.dispatch)
