import { createSlice } from "@reduxjs/toolkit";

const loaderSlice = createSlice({
  name: "loader",
  initialState: { isLoading: false },

  reducers: {
    showLoader: (state) => {
      state.isLoading = true;
    },
    hideLoader: (state) => {
      state.isLoading = false;
    },
  },

  extraReducers: (builder) => {
    builder
      // 🔥 Trigger only for REAL API pending events
      .addMatcher(
        (action) =>
          action.type.endsWith("/pending") &&
          !action.type.startsWith("persist/") &&
          !action.type.includes("middlewareRegistered") &&
          !action.type.includes("authApi/internal") &&
          !action.type.includes("usersApi/internal") &&
          !action.type.includes("booksApi/internal") &&
          !action.type.includes("issueApi/internal") &&
          !action.type.includes("executeQuery") && // RTK internal
          !action.type.includes("prefetch") && // RTK internal
          !action.type.includes("invalidateTags"), // RTK internal

        (state) => {
          state.isLoading = true;
        },
      )

      // 🔥 Hide loader on *any* completed response
      .addMatcher(
        (action) =>
          action.type.endsWith("/fulfilled") ||
          action.type.endsWith("/rejected"),

        (state) => {
          state.isLoading = false;
        },
      );
  },
});

export const { showLoader, hideLoader } = loaderSlice.actions;
export default loaderSlice.reducer;
