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
  tagTypes: ["Books", "Borrowed"],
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
    returnBook: builder.mutation({}),

    searchBooks: builder.query({
      query: (keyword) => ({
        url: `/books/search`,
        method: "GET",
        params: { keyword },
      }),
    }),

    filterBooksByGenre: builder.query({
      query: (genre) => ({
        url: `/books/filter/genre`,
        method: "GET",
        params: { genre },
      }),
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
        url: `/member/${id}/mybooks`,
        method: "GET",
      }),
    }),
    renewBooks: builder.mutation({
      query: (data) => ({
        url: "/transactions/renew",
        method: "POST",
        data,
      }),
    }),
    borrowedHistory: builder.query({
      query: (id) => ({
        url: `/member/sidebar/${id}/history`,
        method: "GET",
      }),
    }),
    borrowBook: builder.mutation({
      query: ({ userId, bookId }) => ({
        url: "/transactions/borrow",
        method: "POST",
        data: { userId, bookId },
      }),

      async onQueryStarted({ bookId }, { dispatch, queryFulfilled }) {
        // Optimistically update getAllBooks cache
        const patchResult = dispatch(
          booksApi.util.updateQueryData("getAllBooks", undefined, (draft) => {
            const book = draft?.find((b) => b.id === bookId);
            if (book && book.availableCopies > 0) {
              book.availableCopies -= 1;
            }
          })
        );

        try {
          await queryFulfilled;
        } catch {
          patchResult.undo(); // rollback on failure
        }
      },

      invalidatesTags: ["Borrowed"],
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
  useRenewBooksMutation,
  useSearchBooksQuery,
  useFilterBooksByGenreQuery,
  useBorrowBookMutation,
} = booksApi;
