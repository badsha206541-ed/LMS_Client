import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  message: null,
  type: "info", // 'success' | 'error' | 'info' | 'warning'
  isVisible: false,
};

const alertSlice = createSlice({
  name: "alert",
  initialState,
  reducers: {
    showAlert: (state, action) => {
      state.message = action.payload.message;
      state.type = action.payload.type || "info";
      state.isVisible = true;
    },
    hideAlert: (state) => {
      state.isVisible = false;
      state.message = null;
    },
  },
});

export const { showAlert, hideAlert } = alertSlice.actions;
export default alertSlice.reducer;