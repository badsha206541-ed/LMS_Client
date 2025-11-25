import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const usersApi = createApi({
  reducerPath: "usersApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  endpoints: (builder) => ({
    getMembers: builder.query({
      query: () => "/users/members",
    }),
    getLibrarians: builder.query({
      query: () => "/users/librarians",
    }),
    addUser: builder.mutation({
      query: (body) => ({
        url: "/users",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useGetMembersQuery,
  useGetLibrariansQuery,
  useAddUserMutation,
} = usersApi;
