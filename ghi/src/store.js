import { configureStore } from '@reduxjs/toolkit';
// import birdsReducer from '../features/birds/birdsSlice';
// import sightingsReducer from '../features/sightings/sightingsSlice';
import { setupListeners } from '@reduxjs/toolkit/query';
import { picsumApi } from './Components/picsum_api/picsumApi';


export const store = configureStore({
    reducer: {
        // authUser
        // birds
        // sightings

        [picsumApi.reducerPath]: picsumApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(picsumApi.middleware),
})

setupListeners(store.dispatch)
