import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';

export const picsumApi = createApi({
    reducerPath: 'picsumApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://picsum.photos/',
    }),
    endpoints: (builder) => ({
        getImages: builder.query({
            query: () => 'v2/list',
        }),
    }),
});

export const {useGetImagesQuery} = picsumApi;
