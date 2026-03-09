import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/axiosBaseQuery';
import type { LoginResponse } from '@/types';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    sendOtp: builder.mutation<{ message: string; expiresIn: number }, { phone: string }>({
      query: (data) => ({ url: '/auth/send-otp', method: 'POST', data }),
    }),

    verifyOtp: builder.mutation<LoginResponse, { phone: string; code: string }>({
      query: (data) => ({ url: '/auth/verify-otp', method: 'POST', data }),
    }),

    logout: builder.mutation<null, void>({
      query: () => ({ url: '/auth/logout', method: 'POST' }),
    }),
  }),
});

export const { useSendOtpMutation, useVerifyOtpMutation, useLogoutMutation } = authApi;
