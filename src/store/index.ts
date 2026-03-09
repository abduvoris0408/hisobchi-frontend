import { configureStore } from '@reduxjs/toolkit';
import { authApi } from '@/features/auth/authApi';
import { adminApi } from '@/features/dashboard/adminApi';
import { usersApi } from '@/features/users/usersApi';
import { transactionsApi } from '@/features/transactions/transactionsApi';
import { analyticsApi } from '@/features/analytics/analyticsApi';
import { categoriesApi } from '@/features/categories/categoriesApi';
import authReducer from '@/features/auth/authSlice';
import themeReducer from './themeSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
    [authApi.reducerPath]: authApi.reducer,
    [adminApi.reducerPath]: adminApi.reducer,
    [usersApi.reducerPath]: usersApi.reducer,
    [transactionsApi.reducerPath]: transactionsApi.reducer,
    [analyticsApi.reducerPath]: analyticsApi.reducer,
    [categoriesApi.reducerPath]: categoriesApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      adminApi.middleware,
      usersApi.middleware,
      transactionsApi.middleware,
      analyticsApi.middleware,
      categoriesApi.middleware,
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
