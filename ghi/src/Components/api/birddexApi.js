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
        getToken: builder.query({
            query: () => ({
                url: '/token',
                credentials: 'include',
            }),
            providesTags: ['User'],
        }),
        login: builder.mutation({
            query: (info) => {
                let formData = null
                if (info instanceof HTMLElement) {
                    formData = new FormData(info)
                } else {
                    formData = new FormData()
                    formData.append('username', info.email)
                    formData.append('password', info.password)
                }
                return {
                    url: '/token',

                    method: 'post',
                    body: formData,
                    credentials: 'include',
                }
            },
            invalidatesTags: (result) => {
                return (result && ['Account']) || []
            },
        }),
        logout: builder.mutation({
            query: () => ({
                url: '/token',
                method: 'DELETE',
                credentials: 'include',
            }),
            invalidatesTags: ['User'],
        }),
    }),
})

export const {
    useGetBirdsQuery,
    useGetSightingsQuery,
    useLogoutMutation,
    useLoginMutation,
    useGetTokenQuery
} = birdsApi;
