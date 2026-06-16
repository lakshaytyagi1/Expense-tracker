import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTransactions } from '../context/TransactionContext';
import SummaryCards from '../components/dashboard/SummaryCards';
import CategoryPieChart from '../components/dashboard/CategoryPieChart';
import MonthlyTrendChart from '../components/dashboard/MonthlyTrendChart';
import RecentTransactions from '../components/dashboard/RecentTransactions';

export default function DashboardPage() {
  const { user } = useAuth();
  const { summary, fetchSummary, refresh } = useTransactions();

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary, refresh]);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          {greeting}, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-gray-500 mt-1 text-sm">
          Here's a summary of your finances
        </p>
      </div>

      {/* Summary cards */}
      <SummaryCards summary={summary} isLoading={!summary} />

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CategoryPieChart data={summary?.byCategory} />
        <MonthlyTrendChart data={summary?.monthlyTrend} />
      </div>

      {/* Recent transactions */}
      <RecentTransactions transactions={summary?.recentTransactions} />
    </div>
  );
}
