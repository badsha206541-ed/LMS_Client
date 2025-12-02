import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    modal: null,
    toast: null,
  },
  reducers: {
    showModal: (state, action) => { state.modal = action.payload; },
    hideModal: (state) => { state.modal = null; },

    showToast: (state, action) => { state.toast = action.payload; },
    hideToast: (state) => { state.toast = null; },
  },
});

export const {
  showLoading,
  hideLoading,
  showModal,
  hideModal,
  showToast,
  hideToast
} = uiSlice.actions;

export default uiSlice.reducer;
