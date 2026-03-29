import { createApi } from "@reduxjs/toolkit/query/react";

import { axiosBaseQuery } from "../axiosBaseQuery";

export const usersApi = createApi({
  reducerPath: "usersApi",
  baseQuery: axiosBaseQuery({
    baseUrl: "/api",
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

    getAllUsersByMember: builder.query({
      query: () => ({
        url: `/admin/sidebar/manageUsers`,
        method: "GET",
      }),
      providesTags: ["AllUsers"],
    }),
    activateUser: builder.mutation({
      query: ({ userId, active }) => ({
        url: `/users/activate/${userId}`,
        method: "PUT",
        params: { active },
      }),
      invalidatesTags: ["AllUsers"],
    }),
    addUser: builder.mutation({
      query: (newUser) => ({
        url: "/users",
        method: "POST",
        data: newUser,
      }),
      invalidatesTags: ["AllUsers"],
    }),

    updateUser: builder.mutation({
      query: ({ userId, data }) => ({
        url: `/users/${userId}`,
        method: "PUT",
        data,
      }),
      invalidatesTags: ["AllUsers"],
    }),

    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["AllUsers"],
    }),

    // Notifications Page
    getNotifications: builder.query({
      query: (userId) => ({
        url: `/notifications/${userId}`,
        method: "GET",
      }),
      providesTags: ["Notifications"],
    }),

    // Mark all as read
    markAllAsRead: builder.mutation({
      query: (userId) => ({
        url: `/notifications/read-all/${userId}`,
        method: "POST",
      }),
      invalidatesTags: ["Notifications"],
    }),
    deleteAllNotification: builder.mutation({
      query: (userId) => ({
        url: `/notifications/all/${userId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Notifications"],
    }),

    deleteNotification: builder.mutation({
      query: (userId) => ({
        url: `/notifications/${userId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Notifications"],
    }),
    // extra
    getMembers: builder.query({
      query: () => "/users/members",
    }),
    getLibrarians: builder.query({
      query: () => "/users/librarians",
    }),

    getAllmember: builder.query({
      query: () => ({
        url: `/librarian/sidebar/managemembers`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "All Member" }],
    }),

    searchMembers: builder.query({
      query: (keyword) => ({
        url: "/librarian/searchMembers",
        params: { keyword },
      }),
    }),

    filterMembers: builder.query({
      query: (status) => ({
        url: "/librarian/filterMembers",
        params: { status },
      }),
    }),

    updateName: builder.mutation({
      query: ({ userId, name }) => ({
        url: `/member/sidebar/${userId}/name`,
        method: "PUT",
        data: { name },
      }),
    }),
    changePassword: builder.mutation({
      query: ({ userId, oldPassword, newPassword }) => ({
        url: `/member/sidebar/${userId}/change-password`,
        method: "PUT",
        data: { oldPassword, newPassword },
      }),
    }),
    getmemberInfo: builder.query({
      query: (memberId) => ({
        url: `/librarian/sidebar/memmberDetails/${memberId}`,
        method: "GET",
      }),
    }),

    getReportsOverview: builder.query({
      query: () => ({
        url: `/admin/sidebar/reports/overview`,
        method: "GET",
      }),
    }),
    getMonthlyActivity: builder.query({
      query: () => ({
        url: `/admin/reports/monthly-activity`,
        method: "GET",
      }),
    }),
    getBooksByCategory: builder.query({
      query: () => ({
        url: `/admin/reports/book-category`,
        method: "GET",
      }),
    }),
    // extra
  }),
});

export const {
  useGetBooksByCategoryQuery,
  useGetMonthlyActivityQuery,
  useGetAllUsersQuery,
  useGetMembersQuery,
  useUpdateUserMutation,
  useGetLibrariansQuery,
  useAddUserMutation,
  useGetNotificationsQuery,
  useMarkAllAsReadMutation,
  useUpdateNameMutation,
  useChangePasswordMutation,
  useGetAllmemberQuery,
  useGetmemberInfoQuery,
  useSearchMembersQuery,
  useFilterMembersQuery,
  useActivateUserMutation,
  useGetAllUsersByMemberQuery,
  useDeleteAllNotificationMutation,
  useDeleteNotificationMutation,
  useDeleteUserMutation,
  useGetReportsOverviewQuery,
} = usersApi;
