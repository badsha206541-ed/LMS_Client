import { createApi } from "@reduxjs/toolkit/query/react";

import { axiosBaseQuery } from "../axiosBaseQuery";

export const usersApi = createApi({
  reducerPath: "usersApi",
  baseQuery: axiosBaseQuery({
    baseUrl: "http://localhost:8090/api",
    prepareHeaders: (headers = {}, { getState }) => {
      const token = getState().auth?.token;
      const newHeaders = { ...headers };

      if (token) newHeaders.Authorization = `Bearer ${token}`;
      return newHeaders;
    },
  }),

  endpoints: (builder) => ({
    // correct
    getAllUsers: builder.query({
      query: () => ({
        url: "/users",
        method: "GET",
      }),
    }),

      // correct
    addUser: builder.mutation({
      query: (body) => ({
        url: "/users",
        method: "POST",
        body,
      }),
    }),

    // extra
    getMembers: builder.query({
      query: () => "/users/members",
    }),
    getLibrarians: builder.query({
      query: () => "/users/librarians",
    }),

    // extra
  }),
});

export const {
  useGetAllUsersQuery,
  useGetMembersQuery,
  useGetLibrariansQuery,
  useAddUserMutation,
} = usersApi;
