import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/axiosBaseQuery';
import type { Transaction, PaginatedResponse, TransactionType } from '@/types';

interface TransactionQuery {
  page?: number;
  limit?: number;
  type?: TransactionType;
  categoryId?: string;
  startDate?: string;
  endDate?: string;
}

export const transactionsApi = createApi({
  reducerPath: 'transactionsApi',
  baseQuery: axiosBaseQuery(),
  tagTypes: ['Transactions'],
  endpoints: (builder) => ({
    getTransactions: builder.query<PaginatedResponse<Transaction>, TransactionQuery>({
      query: (params) => ({ url: '/transactions', params }),
      providesTags: ['Transactions'],
      transformResponse: (response: any) =>
        response.data
          ? response
          : { data: response, meta: { total: 0, page: 1, limit: 20, totalPages: 1 } },
    }),

    getTransaction: builder.query<Transaction, string>({
      query: (id) => ({ url: `/transactions/${id}` }),
    }),

    createTransaction: builder.mutation<
      Transaction,
      { amount: number; type: TransactionType; categoryId: string; note?: string; date?: string }
    >({
      query: (data) => ({ url: '/transactions', method: 'POST', data }),
      invalidatesTags: ['Transactions'],
    }),

    updateTransaction: builder.mutation<Transaction, { id: string; data: Partial<Transaction> }>({
      query: ({ id, data }) => ({ url: `/transactions/${id}`, method: 'PATCH', data }),
      invalidatesTags: ['Transactions'],
    }),

    deleteTransaction: builder.mutation<{ message: string }, string>({
      query: (id) => ({ url: `/transactions/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Transactions'],
    }),
  }),
});

export const {
  useGetTransactionsQuery,
  useGetTransactionQuery,
  useCreateTransactionMutation,
  useUpdateTransactionMutation,
  useDeleteTransactionMutation,
} = transactionsApi;
