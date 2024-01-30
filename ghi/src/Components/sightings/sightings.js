import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';

export const sightingsApi = createApi({
    reducerPath: 'sightingsApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'http://localhost:8000',
    }),
    endpoints: (builder) => ({
        getSightings: builder.query({
            query: (userId) => `/api/users/${userId}/sightings`,
        }),
    }),
});

export const {useGetSightingsQuery} = sightingsApi;
