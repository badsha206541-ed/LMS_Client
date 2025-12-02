import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: null,
  user: null,      
  token: null, 
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.status = true;
      state.user = action.payload;
      state.token = action.payload?.token;
    },
    logout: (state) => {
      state.status = false;
      state.user = null;
      state.token = null;
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
