// ─── Auth ────────────────────────────────────────────────────────────────────
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthUser {
  id: string;
  phone: string;
  name: string | null;
  avatarUrl: string | null;
  role: 'USER' | 'ADMIN';
  language: string;
  currency: string;
  telegramId: string | null;
}

export interface LoginResponse extends AuthTokens {
  isNewUser: boolean;
  user: AuthUser;
}

// ─── User ────────────────────────────────────────────────────────────────────
export interface User {
  id: string;
  phone: string;
  name: string | null;
  avatarUrl: string | null;
  role: 'USER' | 'ADMIN';
  isActive: boolean;
  language: string;
  currency: string;
  telegramId: string | null;
  createdAt: string;
  _count?: {
    transactions: number;
    budgets?: number;
  };
}

export interface UserDetail extends User {
  stats: {
    _sum: { amount: number | null };
    _count: number;
  };
  _count: {
    transactions: number;
    budgets: number;
  };
}

// ─── Transaction ─────────────────────────────────────────────────────────────
export type TransactionType = 'INCOME' | 'EXPENSE';

export interface Transaction {
  id: string;
  userId: string;
  categoryId: string;
  amount: string;
  type: TransactionType;
  note: string | null;
  date: string;
  source: string;
  category: {
    id: string;
    nameUz: string;
    emoji: string;
    color: string;
  };
}

// ─── Category ────────────────────────────────────────────────────────────────
export interface Category {
  id: string;
  name: string;
  nameUz: string;
  nameRu: string;
  emoji: string;
  color: string;
  type: TransactionType;
  isDefault: boolean;
  sortOrder: number;
  userId: string | null;
}

// ─── Budget ──────────────────────────────────────────────────────────────────
export interface Budget {
  id: string;
  userId: string;
  categoryId: string;
  amount: number;
  month: number;
  year: number;
  category: Category;
  spent: number;
  percentage: number;
}

// ─── Analytics ───────────────────────────────────────────────────────────────
export interface MonthlySummary {
  month: number;
  year: number;
  totalExpense: number;
  totalIncome: number;
  balance: number;
  savingsRate: number;
  transactionCount: number;
}

export interface CategoryAnalysis {
  categoryId: string;
  categoryName: string;
  emoji: string;
  color: string;
  amount: number;
  count: number;
  percentage: number;
}

export interface DailyExpense {
  day: number;
  amount: number;
}

export interface MonthlyTrend {
  month: number;
  year: number;
  totalExpense: number;
  totalIncome: number;
  balance: number;
}

// ─── Admin Dashboard ─────────────────────────────────────────────────────────
export interface DashboardStats {
  users: {
    total: number;
    active: number;
    newThisMonth: number;
    newToday: number;
    telegram: number;
  };
  transactions: {
    total: number;
    thisMonth: number;
    totalExpense: number;
    totalIncome: number;
  };
}

export interface UserGrowthPoint {
  date: string;
  newUsers: number;
}

// ─── Pagination ───────────────────────────────────────────────────────────────
export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

// ─── API Response ─────────────────────────────────────────────────────────────
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta?: PaginationMeta;
}
