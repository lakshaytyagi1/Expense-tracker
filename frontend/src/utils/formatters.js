import { format, parseISO } from 'date-fns';

export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);

export const formatDate = (date) => {
  try {
    const d = typeof date === 'string' ? parseISO(date) : new Date(date);
    return format(d, 'dd MMM yyyy');
  } catch {
    return 'Invalid date';
  }
};

export const formatMonthYear = (year, month) => {
  const d = new Date(year, month - 1, 1);
  return format(d, 'MMM yy');
};

export const CATEGORIES = [
  'Food & Dining',
  'Transport',
  'Shopping',
  'Entertainment',
  'Health & Fitness',
  'Bills & Utilities',
  'Education',
  'Travel',
  'Salary',
  'Freelance',
  'Investment',
  'Other',
];

export const CATEGORY_COLORS = {
  'Food & Dining': '#f59e0b',
  'Transport': '#3b82f6',
  'Shopping': '#ec4899',
  'Entertainment': '#8b5cf6',
  'Health & Fitness': '#10b981',
  'Bills & Utilities': '#6b7280',
  'Education': '#0ea5e9',
  'Travel': '#f97316',
  'Salary': '#22c55e',
  'Freelance': '#14b8a6',
  'Investment': '#a855f7',
  'Other': '#94a3b8',
};

// Export transactions to CSV
export const exportToCSV = (transactions) => {
  const headers = ['Date', 'Type', 'Category', 'Description', 'Amount'];
  const rows = transactions.map((t) => [
    formatDate(t.date),
    t.type,
    t.category,
    `"${t.description.replace(/"/g, '""')}"`,
    t.amount,
  ]);

  const csvContent = [headers, ...rows].map((r) => r.join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `transactions_${format(new Date(), 'yyyy-MM-dd')}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};
