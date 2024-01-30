import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';

export const birdsApi = createApi({
    reducerPath: 'birdsApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'http://localhost:8000',
    }),
    endpoints: (builder) => ({
        getBirds: builder.query({
            query: () => '/api/birds',
        }),
    }),
});

export const {useGetBirdsQuery} = birdsApi;
