import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../axiosBaseQuery";
export const dashboardApi = createApi({
  reducerPath: "dashboardApi",
  baseQuery: axiosBaseQuery({
    baseUrl: "http://localhost:8090/api",
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getDashboardStats: builder.query({
      query: () => ({
        url: "/admin/dashboard/overview",
        method: "GET",
      }),
      providesTags: (result, error, id) => [
    { type: "MemberStats", id },
  ],
    }),
    getDueSoonList: builder.query({
      query: () => ({
        url: "/admin/dashboard/due-soon",
        method: "GET",
      }),
    }),
    getMemberStats: builder.query({
      query: (id) => ({
        url: `/member/dashboard/${id}/overview`,
        method: "GET",
      }),
    }),
    
    getCurrentlyBorrowed: builder.query({
      query: (id) => ({
        url: `/member/${id}/mybooks`,
        method: "GET",
      }),
    }),
    getRecommendedBooks: builder.query({
      query: (id) => ({
        url: `/member/dashboard/${id}/recommendedbooks`,
        method: "GET",
      }),
    }),
  }),
});
export const { useGetDashboardStatsQuery, useGetDueSoonListQuery, useGetMemberStatsQuery, useGetCurrentlyBorrowedQuery, useGetRecommendedBooksQuery } =
  dashboardApi;
