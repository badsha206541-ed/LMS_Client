// src/redux/api/booksApi.js
import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../axiosBaseQuery";

export const booksApi = createApi({
  reducerPath: "booksApi",
  baseQuery: axiosBaseQuery({
    baseUrl: "/api",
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

    getAllBooksMember: builder.query({
      query: (id) => ({
        url: `/books/browse/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "MemberBooks", id }],
    }),
    addBook: builder.mutation({
      query: (data) => ({
        url: "/books",
        method: "POST",
        data,
      }),
      invalidatesTags: ["Books"],
    }),
    returnBook: builder.mutation({
      query: (data) => ({
        url: "/transactions/return",
        method: "POST",
        data,
      }),
      invalidatesTags: (result, error, { userId }) => [
        { type: "MyBooks", id: userId },
        { type: "MemberStats", id: userId },
      ],
    }),

    getAllUsersBorrowedBooks: builder.query({
      query: (data) => ({
        url: "/librarian/sidebar/borrowedBooks",
        method: "GET",
      }),
      providesTags: ["UsersBorrowedBooks"],
    }),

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
      query: ({ id, data }) => ({
        url: `/books/${id}`,
        method: "PUT",
        data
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
      providesTags: ["MyBooks"],
    }),
    renewBooks: builder.mutation({
      query: (data) => ({
        url: "/transactions/renew",
        method: "POST",
        data,
      }),
      invalidatesTags: ["MyBooks", "MemberStats"]
    }),
    markAsReturn: builder.mutation({
      query: (transactionId) => ({
        url: `/librarian/sidebar/borrowedBooks/${transactionId}`,
        method: "POST",
      }),
      invalidatesTags: ["UsersBorrowedBooks"],
    }),
    borrowedHistory: builder.query({
      query: (id) => ({
        url: `/member/sidebar/${id}/history`,
        method: "GET",
      }),
    }),
    getAllPendingRequests: builder.query({
      query: () => ({
        url: `/librarian/sidebar/pending-request`,
        method: "GET",
      }),
      providesTags: ["PendingRequests"],
    }),

    approveBorrowBook: builder.mutation({
      query: (transactionId) => ({
        url: `/transactions/approve/borrow/${transactionId}`,
        method: "POST",
      }),
      invalidatesTags: ["PendingRequests"],
    }),
    approveReturnBook: builder.mutation({
      query: (transactionId) => ({
        url: `/transactions/approve/return/${transactionId}`,
        method: "POST",
      }),
      invalidatesTags: ["PendingRequests"],
    }),

    rejectBorrowBookRequest: builder.mutation({
      query: ({ transactionId, reason }) => ({
        url: `/transactions/decline/borrow/${transactionId}`,
        method: "POST",
        body: { reason },
      }),
      invalidatesTags: ["PendingRequests"],
    }),

    rejectReturnBook: builder.mutation({
      query: ({ transactionId, reason }) => ({
        url: `/transactions/decline/return/${transactionId}`,
        method: "POST",
        body: { reason },
      }),
      invalidatesTags: ["PendingRequests"],
    }),

    borrowBook: builder.mutation({
      query: ({ userId, bookId }) => ({
        url: "/transactions/borrow",
        method: "POST",
        data: { userId, bookId },
      }),

      async onQueryStarted({ bookId }, { dispatch, queryFulfilled }) {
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
          patchResult.undo();
        }
      },

      invalidatesTags: (result, error, { userId }) => [
        { type: "MemberBooks", id: userId }, // 🔁 re-fetch member books
        { type: "Books" }, // 🔁 re-fetch all books (optional)
        { type: "MemberStats", id: userId }, // 🔁 re-fetch stats (optional)
      ],
    }),
  }),
});

export const {
  useGetAllBooksMemberQuery,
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
  useReturnBookMutation,
  useGetAllUsersBorrowedBooksQuery,
  useMarkAsReturnMutation,
  useGetAllPendingRequestsQuery,
  useApproveBorrowBookMutation,
  useApproveReturnBookMutation,
  useRejectBorrowBookRequestMutation,
  useRejectReturnBookMutation,
} = booksApi;
