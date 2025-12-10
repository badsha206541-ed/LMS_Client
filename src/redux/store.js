import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./rootReducer";
import { persistStore } from "redux-persist";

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
    getDefaultMiddleware({
      serializableCheck: false, // required for redux-persist
    })
      .concat(authApi.middleware)
      .concat(booksApi.middleware)
      .concat(usersApi.middleware)
      .concat(issueApi.middleware)
      .concat(dashboardApi.middleware),
});


export const persistor = persistStore(store);