import { createSlice } from "@reduxjs/toolkit";

const loaderSlice = createSlice({
  name: "loader",
  initialState: { isLoading: true },
  reducers: {
    showLoader: (state) => { state.isLoading = true; },
    hideLoader: (state) => { state.isLoading = false; },
  },
});

export const { showLoader, hideLoader } = loaderSlice.actions;
export default loaderSlice.reducer;
