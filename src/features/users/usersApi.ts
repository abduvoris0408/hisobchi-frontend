import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/axiosBaseQuery';

// Users API is handled via adminApi, this is a re-export alias for clarity
// Can be extended with additional user-specific endpoints
export const usersApi = createApi({
  reducerPath: 'usersApi',
  baseQuery: axiosBaseQuery(),
  endpoints: () => ({}),
});
