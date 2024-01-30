import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import userReducer from './Components/authUser/userSlice';
import { birdsApi } from './Components/birds/birds';
import { sightingsApi } from './Components/sightings/sightings';
// import sightingsReducer from '../features/sightings/sightingsSlice';
import { picsumApi } from './Components/picsum_api/picsumApi';


export const store = configureStore({
    reducer: {
        user: userReducer,
        [birdsApi.reducerPath]: birdsApi.reducer,
        [sightingsApi.reducerPath]: sightingsApi.reducer,

        // [picsumApi.reducerPath]: picsumApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(birdsApi.middleware).concat(sightingsApi.middleware),

    // middleware: (getDefaultMiddleware) =>
    //     getDefaultMiddleware().concat(picsumApi.middleware),
})

setupListeners(store.dispatch)
