// lib/store/store.ts
import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { combineReducers } from 'redux';

import authReducer from './slices/authSlice';
import doctorSignupReducer from './slices/doctorSignupSlice';
import { authApi } from './slices/authApiSlice';
import { doctorApi } from './slices/doctorApiSlice';
import { userApi } from './slices/userApiSlice';
import { availabilityApi } from './slices/availabilityApiSlice';
import { consultationsApi } from './slices/consultationsApiSlice';
import { api as dashboardApi } from '../dashboard-store/apiSlice';

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth'],
};

const rootReducer = combineReducers({
  auth: authReducer,
  doctorSignup: doctorSignupReducer,
  [authApi.reducerPath]: authApi.reducer,
  [doctorApi.reducerPath]: doctorApi.reducer,
  [userApi.reducerPath]: userApi.reducer,
  [availabilityApi.reducerPath]: availabilityApi.reducer,
  [consultationsApi.reducerPath]: consultationsApi.reducer,
  [dashboardApi.reducerPath]: dashboardApi.reducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(
      authApi.middleware, 
      doctorApi.middleware, 
      userApi.middleware,
      availabilityApi.middleware,
      consultationsApi.middleware,
      dashboardApi.middleware
    ),
});

setupListeners(store.dispatch);

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
