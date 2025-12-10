import { combineReducers } from "@reduxjs/toolkit";

import {
  authReducer,
  booksReducer,
  usersReducer,
  issueReducer,
  uiReducer,
  loaderReducer,
  themeSlice,
} from "./features/index.js";

import {
  authApi,
  booksApi,
  usersApi,
  issueApi,
  dashboardApi,
} from "./features/index.js";

import storage from "redux-persist/lib/storage";
import { persistReducer } from "redux-persist";

const authPersistConfig = {
  key: "root",
  storage,
whitelist: ["auth", "theme"],
};
export default combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  books: booksReducer,
  users: usersReducer,
  issue: issueReducer,
  ui: uiReducer,
  loader: loaderReducer,
  theme: themeSlice,

  // API reducers
  [authApi.reducerPath]: authApi.reducer,
  [booksApi.reducerPath]: booksApi.reducer,
  [usersApi.reducerPath]: usersApi.reducer,
  [issueApi.reducerPath]: issueApi.reducer,
  [dashboardApi.reducerPath]: dashboardApi.reducer,
});
