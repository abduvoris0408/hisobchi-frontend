import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/axiosBaseQuery';
import type { DashboardStats, UserGrowthPoint, User, UserDetail, PaginatedResponse } from '@/types';

export const adminApi = createApi({
  reducerPath: 'adminApi',
  baseQuery: axiosBaseQuery(),
  tagTypes: ['Users', 'Stats'],
  endpoints: (builder) => ({
    // ── Dashboard ──────────────────────────────────────────────────────────
    getDashboardStats: builder.query<DashboardStats, void>({
      query: () => ({ url: '/admin/stats' }),
      providesTags: ['Stats'],
    }),

    getUserGrowth: builder.query<{ data: UserGrowthPoint[] }, void>({
      query: () => ({ url: '/admin/growth' }),
    }),

    // ── Users ──────────────────────────────────────────────────────────────
    getUsers: builder.query<
      PaginatedResponse<User>,
      { page?: number; limit?: number; search?: string }
    >({
      query: (params) => ({ url: '/admin/users', params }),
      providesTags: ['Users'],
      // Merge raw response — backend wraps in { data, meta }
      transformResponse: (response: { data: User[]; meta: PaginatedResponse<User>['meta'] }) =>
        response,
    }),

    getUserDetail: builder.query<UserDetail, string>({
      query: (id) => ({ url: `/admin/users/${id}` }),
      providesTags: (_result, _error, id) => [{ type: 'Users', id }],
    }),

    blockUser: builder.mutation<{ message: string }, string>({
      query: (id) => ({ url: `/admin/users/${id}/block`, method: 'PATCH' }),
      invalidatesTags: ['Users', 'Stats'],
    }),

    unblockUser: builder.mutation<{ message: string }, string>({
      query: (id) => ({ url: `/admin/users/${id}/unblock`, method: 'PATCH' }),
      invalidatesTags: ['Users'],
    }),

    changeRole: builder.mutation<{ message: string }, { id: string; role: 'USER' | 'ADMIN' }>({
      query: ({ id, role }) => ({
        url: `/admin/users/${id}/role`,
        method: 'PATCH',
        data: { role },
      }),
      invalidatesTags: ['Users'],
    }),

    broadcast: builder.mutation<{ message: string }, { title: string; body: string }>({
      query: (data) => ({ url: '/admin/broadcast', method: 'POST', data }),
    }),
  }),
});

export const {
  useGetDashboardStatsQuery,
  useGetUserGrowthQuery,
  useGetUsersQuery,
  useGetUserDetailQuery,
  useBlockUserMutation,
  useUnblockUserMutation,
  useChangeRoleMutation,
  useBroadcastMutation,
} = adminApi;
