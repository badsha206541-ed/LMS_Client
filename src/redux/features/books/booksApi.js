// src/redux/api/booksApi.js
import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../axiosBaseQuery";

export const booksApi = createApi({
  reducerPath: "booksApi",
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
    getAllBooks: builder.query({
      query: () => ({
        url: "/books",
        method: "GET",
      }),
      providesTags: ["Books"],
    }),
    addBook: builder.mutation({
      query: (data) => ({
        url: "/books",
        method: "POST",
        data,
      }),
      invalidatesTags: ["Books"],
    }),
    updateBook: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/books/${id}`,
        method: "PUT",
        data,
      }),
      invalidatesTags: ["Books"],
    }),
    deleteBook: builder.mutation({
      query: (id) => ({
        url: `/books/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Books"],
    }),
    borrowedBooks: builder.query({
      query: () => ({
        url: "/transactions/borrowed-books",
        method: "GET",
      }),
    }),
    myBooks: builder.query({
      query: (id) => ({
        url: `/dashboard/member/${id}/mybooks`,
        method: "GET",
      }),
    }),
    borrowedHistory: builder.query({
      query: (id) => ({
        url: `/dashboard/member/${id}/history`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetAllBooksQuery,
  useAddBookMutation,
  useUpdateBookMutation,
  useDeleteBookMutation,
  useBorrowedBooksQuery,
  useMyBooksQuery,
  useBorrowedHistoryQuery,
} = booksApi;
