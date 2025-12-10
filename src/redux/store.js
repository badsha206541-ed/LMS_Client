import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./rootReducer"; 
import {
    persistStore,
    persistReducer,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage'; 

import {
    authApi,
    booksApi,
    usersApi,
    issueApi,
    dashboardApi,
} from "./features/index";

const persistConfig = {
    key: 'root', 
    storage, 
    whitelist: ['auth', 'theme', 'ui'], 
    blacklist: [
        authApi.reducerPath,
        booksApi.reducerPath,
        usersApi.reducerPath,
        issueApi.reducerPath,
        dashboardApi.reducerPath,
    ],
};
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
   
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) => 
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        })
        .concat(authApi.middleware)
        .concat(booksApi.middleware)
        .concat(usersApi.middleware)
        .concat(issueApi.middleware)
        .concat(dashboardApi.middleware),
});
export const persistor = persistStore(store); 