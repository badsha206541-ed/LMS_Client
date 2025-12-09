import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./rootReducer";

import {
  authApi,
  booksApi,
  usersApi,
  issueApi,
  dashboardApi,
} from "./features/index";

export const store = configureStore({
  reducer: rootReducer,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(booksApi.middleware)
      .concat(usersApi.middleware)
      .concat(issueApi.middleware)
      .concat(dashboardApi.middleware),
});
