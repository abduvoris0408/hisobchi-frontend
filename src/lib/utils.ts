import dayjs from 'dayjs';

// ─── Number formatting ────────────────────────────────────────────────────────
export const formatCurrency = (amount: number, currency = 'UZS'): string => {
  if (currency === 'UZS') {
    return new Intl.NumberFormat('uz-UZ').format(amount) + " so'm";
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatNumber = (num: number): string =>
  new Intl.NumberFormat('uz-UZ').format(num);

export const formatCompact = (num: number): string => {
  if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1) + 'B';
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + 'M';
  if (num >= 1_000) return (num / 1_000).toFixed(1) + 'K';
  return String(num);
};

// ─── Date formatting ─────────────────────────────────────────────────────────
export const formatDate = (date: string | Date, format = 'DD.MM.YYYY'): string =>
  dayjs(date).format(format);

export const formatDateTime = (date: string | Date): string =>
  dayjs(date).format('DD.MM.YYYY HH:mm');

export const fromNow = (date: string | Date): string => {
  const diff = dayjs().diff(dayjs(date), 'day');
  if (diff === 0) return 'Bugun';
  if (diff === 1) return 'Kecha';
  if (diff < 7) return `${diff} kun oldin`;
  if (diff < 30) return `${Math.floor(diff / 7)} hafta oldin`;
  return formatDate(date);
};

// ─── Color utils ─────────────────────────────────────────────────────────────
export const getStatusColor = (isActive: boolean) =>
  isActive ? 'success' : 'error';

export const getRoleColor = (role: string) =>
  role === 'ADMIN' ? 'gold' : 'blue';

export const getTransactionColor = (type: string) =>
  type === 'INCOME' ? '#3FB950' : '#F85149';
