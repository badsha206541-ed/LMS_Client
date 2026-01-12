import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: null, // true if logged in
  user: null, // user info { name, role, ... }
  token: null, // auth token
  identifier: null,
  twoFARequired: false, // true if 2FA is required for this user
  twoFAVerified: false, // true if user has completed 2FA
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setLoginPending2FA: (state, action) => {
      state.identifier = action.payload.identifier;
      state.twoFARequired = true;
      state.twoFAVerified = false;
      state.status = false;
    },
    setAuthenticated: (state, action) => {
      state.status = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.twoFARequired = false;
      state.twoFAVerified = true;
      state.identifier = null;
    },
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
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

export const { setLoginPending2FA, setAuthenticated, logout, updateUser } =
  authSlice.actions;
export default authSlice.reducer;
