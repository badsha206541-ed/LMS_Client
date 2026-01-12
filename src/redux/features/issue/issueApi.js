import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const issueApi = createApi({
  reducerPath: "issueApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  endpoints: (builder) => ({
    issueBook: builder.mutation({
      query: (body) => ({
        url: "/issue",
        method: "POST",
        body,
      }),
    }),
    returnBook: builder.mutation({
      query: (body) => ({
        url: "/issue/return",
        method: "POST",
        body,
      }),
    }),
    getIssuedBooks: builder.query({
      query: () => "/issue",
    }),
  }),
});

export const {
  useIssueBookMutation,
  useReturnBookMutation,
  useGetIssuedBooksQuery,
} = issueApi;
