import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/axiosBaseQuery';
import type {
  MonthlySummary, CategoryAnalysis, DailyExpense, MonthlyTrend, TransactionType,
} from '@/types';

export const analyticsApi = createApi({
  reducerPath: 'analyticsApi',
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    getMonthlySummary: builder.query<MonthlySummary, { month: number; year: number }>({
      query: (params) => ({ url: '/analytics/summary', params }),
    }),

    getCategoryAnalysis: builder.query<
      { data: CategoryAnalysis[]; meta: { total: number } },
      { month: number; year: number; type?: TransactionType }
    >({
      query: (params) => ({ url: '/analytics/by-category', params }),
    }),

    getDailyExpenses: builder.query<{ data: DailyExpense[] }, { month: number; year: number }>({
      query: (params) => ({ url: '/analytics/daily', params }),
    }),

    getMonthlyTrend: builder.query<{ data: MonthlyTrend[] }, void>({
      query: () => ({ url: '/analytics/trend' }),
    }),
  }),
});

export const {
  useGetMonthlySummaryQuery,
  useGetCategoryAnalysisQuery,
  useGetDailyExpensesQuery,
  useGetMonthlyTrendQuery,
} = analyticsApi;
