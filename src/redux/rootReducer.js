import { combineReducers } from "@reduxjs/toolkit";

import {
  authReducer,
  booksReducer,
  usersReducer,
  issueReducer,
  uiReducer,
  loaderReducer,
  themeSlice,
 alertReducer
} from "./features/index.js";

import {
  authApi,
  booksApi,
  usersApi,
  issueApi,
  dashboardApi,
} from "./features/index.js";


export default combineReducers({
  auth: authReducer,
  books: booksReducer,
  users: usersReducer,
  issue: issueReducer,
  ui: uiReducer,
  loader: loaderReducer,
  theme: themeSlice,
  alert: alertReducer,

  // API reducers
  [authApi.reducerPath]: authApi.reducer,
  [booksApi.reducerPath]: booksApi.reducer,
  [usersApi.reducerPath]: usersApi.reducer,
  [issueApi.reducerPath]: issueApi.reducer,
  [dashboardApi.reducerPath]: dashboardApi.reducer,
});
