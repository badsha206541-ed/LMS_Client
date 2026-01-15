import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../axiosBaseQuery";
export const dashboardApi = createApi({
  reducerPath: "dashboardApi",
  baseQuery: axiosBaseQuery({
    baseUrl: "/api",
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
      providesTags: (result, error, id) => [{ type: "MemberStats", id }],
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
    getLibrarianStats: builder.query({
      query: (id) => ({
        url: `/librarian/dashboard/overview`,
        method: "GET",
      }),
    }),

    getTodayActivity: builder.query({
      query: () => ({
        url: `/librarian/dashboard/today-activity`,
        method: "GET",
      }),
    }),
    getCurrentlyBorrowed: builder.query({
      query: (id) => ({
        url: `/member/${id}/mybooks`,
        method: "GET",
      }),
      providesTags: ["CurrentlyBorrowedBooks"],
    }),
    getPendingReturns: builder.query({
      query: (id) => ({
        url: `/librarian/dashboard/pending-returns`,
        method: "GET",
      }),
      providesTags: ["PendingReturns"],
    }),

    sendReminderToReturn: builder.mutation({
      query: (transactionId) => ({
        url: `/transactions/${transactionId}/reminder`,
        method: "POST",
      }),
      invalidatesTags: ["PendingReturns"],
    }),
    getRecommendedBooks: builder.query({
      query: (id) => ({
        url: `/member/dashboard/${id}/recommendedbooks`,
        method: "GET",
      }),
    }),
    getOverdueBooks: builder.query({
      query: () => ({
        url: `/admin/dashboard/overdue`,
        method: "GET",
      }),
    }),
    getBorrowerActivity: builder.query({
      query: () => ({
        url: `/admin/dashboard/borrower-activity-graph`,
        method: "GET",
      }),
    }),

    getMemberActivity: builder.query({
      query: () => ({
        url: `/admin/dashboard/member-graph`,
        method: "GET",
      }),
    }),
  }),
});
export const {
  useGetDashboardStatsQuery,
  useGetDueSoonListQuery,
  useGetMemberStatsQuery,
  useGetCurrentlyBorrowedQuery,
  useGetRecommendedBooksQuery,
  useGetLibrarianStatsQuery,
  useGetTodayActivityQuery,
  useGetPendingReturnsQuery,
  useSendReminderToReturnMutation,
  useGetOverdueBooksQuery,
  useGetBorrowerActivityQuery,
  useGetMemberActivityQuery,
} = dashboardApi;
