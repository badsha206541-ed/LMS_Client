import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: null, // true if logged in
  user: null, // user info { name, role, ... }
  token: null, // auth token
  twoFARequired: false, // true if 2FA is required for this user
  twoFAVerified: false, // true if user has completed 2FA
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.status = true;
      state.user = action.payload.user;
      state.token = action.payload.token || null;
      state.twoFARequired = action.payload.twoFARequired || false;
      state.twoFAVerified = !state.twoFARequired; // if 2FA required, initially false
    },
    verify2FA: (state) => {
      state.twoFAVerified = true;
    },
    logout: (state) => {
      state.status = false;
      state.user = null;
      state.token = null;
      state.twoFARequired = false;
      state.twoFAVerified = false;
    },
  },
});

export const { setCredentials, verify2FA, logout } = authSlice.actions;
export default authSlice.reducer;
