import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { Link } from 'react-router-dom';

export default function RecentTransactions({ transactions }) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="card">
        <h3 className="text-base font-semibold text-gray-800 mb-4">Recent Transactions</h3>
        <p className="text-gray-400 text-sm text-center py-8">No transactions yet</p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-gray-800">Recent Transactions</h3>
        <Link to="/transactions" className="text-sm text-blue-600 hover:underline">
          View all
        </Link>
      </div>
      <div className="space-y-3">
        {transactions.map((t) => (
          <div key={t._id} className="flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                t.type === 'income' ? 'bg-green-50' : 'bg-red-50'
              }`}
            >
              {t.type === 'income' ? (
                <ArrowUpRight size={16} className="text-green-600" />
              ) : (
                <ArrowDownRight size={16} className="text-red-500" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">{t.description}</p>
              <p className="text-xs text-gray-400">
                {t.category} · {formatDate(t.date)}
              </p>
            </div>
            <span
              className={`text-sm font-semibold flex-shrink-0 ${
                t.type === 'income' ? 'text-green-600' : 'text-red-500'
              }`}
            >
              {t.type === 'income' ? '+' : '-'}
              {formatCurrency(t.amount)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
