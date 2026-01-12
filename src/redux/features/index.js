import authReducer from "../features/auth/authSlice";
import booksReducer from "../features/books/booksSlice";
import usersReducer from "../features/users/usersSlice";
import issueReducer from "../features/issue/issueSlice";
import uiReducer from "../features/ui/uiSlice";
import alertReducer from "../features/alert/alertSlice";
import loaderReducer from "../features/alert/loaderSlice";
import themeSlice from "../features/theme/themeSlice";

import { authApi } from "../features/auth/authApi";
import { booksApi } from "../features/books/booksApi";
import { usersApi } from "../features/users/usersApi";
import { issueApi } from "../features/issue/issueApi";
import { dashboardApi } from "./dashboard/dashboardApi";

export {
  authReducer,
  alertReducer,
  booksReducer,
  usersReducer,
  issueReducer,
  uiReducer,
  loaderReducer,
  themeSlice,
  authApi,
  booksApi,
  usersApi,
  issueApi,
  dashboardApi,
};
