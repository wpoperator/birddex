import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';

export const birdsApi = createApi({
    reducerPath: 'birddexApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'http://localhost:8000',
    }),
    endpoints: (builder) => ({
        getBirds: builder.query({
            query: () => '/api/birds',
        }),
        getSightings: builder.query({
            query: (userId) => `/api/users/${userId}/sightings`,
        }),
    }),
})

export const {useGetBirdsQuery, useGetSightingsQuery} = birdsApi;
