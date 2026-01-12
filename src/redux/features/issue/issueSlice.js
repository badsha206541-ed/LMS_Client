import { createSlice } from "@reduxjs/toolkit";

export const issueSlice = createSlice({
  name: "issue",
  initialState: {
    selectedIssue: null,
  },
  reducers: {
    setSelectedIssue: (state, action) => {
      state.selectedIssue = action.payload;
    },
  },
});

export const { setSelectedIssue } = issueSlice.actions;
export default issueSlice.reducer;
