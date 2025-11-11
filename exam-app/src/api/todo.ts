import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { IGetData } from './todo.type'

export const todoApi = createApi({
    reducerPath: 'todoApi',
    tagTypes:["Todo"],
  baseQuery: fetchBaseQuery({ baseUrl: 'https://to-dos-api.softclub.tj' }),
  endpoints: (builder) => ({
    getUsers: builder.query<IGetData,null>({
        query: () => `/api/to-dos`,
        providesTags:["Todo"]
    }),
      AddUser: builder.mutation({
          query: (form) => ({
              url: "/api/to-dos",
              method: "POST",
              body:form
          }),
          invalidatesTags:["Todo"]
      }),
      EditUser: builder.mutation({
          query: (form) => ({
              url: `/api/to-dos`,
              method: "PUT",
              body:form
          }),
          invalidatesTags:["Todo"]
      }),
      DeleteUser: builder.mutation({
          query: (id) => ({
              url: `/api/to-dos?id=${id}`,
              method:"DELETE"
          }),
          invalidatesTags:["Todo"]
      }),
      AddIMG: builder.mutation({
          query: ({ form, id }) => ({
              url: `/api/to-dos/${id}/images`,
              method: "POST",
              body:form
          }),
          invalidatesTags:["Todo"]
      }),
      DeleteIMG: builder.mutation({
          query: (id) => ({
              url: `/api/to-dos/images/${id}`,
              method:"DELETE"
          }),
          invalidatesTags:["Todo"]
      }),
      checkedStatus: builder.mutation({
          query: (id) => ({
              url: `/completed?id=${id}`,
              method:"PUT"  
          }),
          invalidatesTags:["Todo"]
      }),
      getById: builder.query({
          query: (id) => `/api/to-dos/${id}`,
          providesTags:["Todo"]
      })
  }),
})


export const { useGetUsersQuery,useAddUserMutation,useEditUserMutation,useDeleteUserMutation,useAddIMGMutation,useDeleteIMGMutation,useCheckedStatusMutation,useGetByIdQuery } = todoApi