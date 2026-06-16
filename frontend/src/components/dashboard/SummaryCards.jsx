import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

const StatCard = ({ label, value, icon: Icon, colorClass, bgClass }) => (
  <div className="card flex items-center gap-4">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${bgClass}`}>
      <Icon size={22} className={colorClass} />
    </div>
    <div className="min-w-0">
      <p className="text-sm text-gray-500 font-medium">{label}</p>
      <p className="text-xl font-bold text-gray-900 truncate">{value}</p>
    </div>
  </div>
);

const SkeletonCard = () => (
  <div className="card flex items-center gap-4">
    <div className="skeleton w-12 h-12 rounded-xl flex-shrink-0" />
    <div className="flex-1 space-y-2">
      <div className="skeleton h-4 w-24 rounded" />
      <div className="skeleton h-6 w-32 rounded" />
    </div>
  </div>
);

export default function SummaryCards({ summary, isLoading }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  const balance = summary?.balance ?? 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <StatCard
        label="Total Income"
        value={formatCurrency(summary?.totalIncome ?? 0)}
        icon={TrendingUp}
        colorClass="text-green-600"
        bgClass="bg-green-50"
      />
      <StatCard
        label="Total Expenses"
        value={formatCurrency(summary?.totalExpense ?? 0)}
        icon={TrendingDown}
        colorClass="text-red-500"
        bgClass="bg-red-50"
      />
      <StatCard
        label="Balance"
        value={formatCurrency(balance)}
        icon={Wallet}
        colorClass={balance >= 0 ? 'text-blue-600' : 'text-orange-500'}
        bgClass={balance >= 0 ? 'bg-blue-50' : 'bg-orange-50'}
      />
    </div>
  );
}
