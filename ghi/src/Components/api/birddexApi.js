import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const birdsApi = createApi({
    reducerPath: 'birddexApi',
    tagTypes: ['Birds', 'Sighting', 'User'],
    baseQuery: fetchBaseQuery({
        baseUrl: 'http://localhost:8000',
    }),
    endpoints: (builder) => ({
        getBirds: builder.query({
            query: () => '/api/birds',
            providesTags: ['Birds'],
        }),
        getSightings: builder.query({
            query: (userId) => `/api/users/${userId}/sightings`,
            providesTags: ['Sightings'],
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
                let formData = new FormData()
                formData.append('username', info.email)
                formData.append('password', info.password)

                return {
                    url: '/token',
                    method: 'post',
                    body: formData,
                    credentials: 'include',
                }
            },
            invalidatesTags: (result) => {
                return (result && ['User']) || []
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
        signup: builder.mutation({
            query: (info) => {
                return {
                    url: '/api/users',
                    method: 'post',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(info),
                    credentials: 'include',
                }
            },
            invalidatesTags: (result) => {
                return (result && ['User']) || []
            },
        }),
        addSighting: builder.mutation({
            query: ({ userId, info }) => {
                console.log(userId, info)
                return {
                    url: `/api/users/${userId}/sightings/`,
                    method: 'post',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(info),
                    credentials: 'include',
                }
            },
            invalidatesTags: (result) => {
                return (result && ['Sightings']) || []
            },
        }),
    }),
})

export const {
    useGetBirdsQuery,
    useGetSightingsQuery,
    useLogoutMutation,
    useLoginMutation,
    useGetTokenQuery,
    useSignupMutation,
    useAddSightingMutation,
} = birdsApi
