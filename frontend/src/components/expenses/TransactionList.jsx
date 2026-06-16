import { ArrowUpRight, ArrowDownRight, Pencil, Trash2 } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/formatters';

const SkeletonRow = () => (
  <div className="flex items-center gap-3 py-3 border-b border-gray-50">
    <div className="skeleton w-9 h-9 rounded-full flex-shrink-0" />
    <div className="flex-1 space-y-1.5">
      <div className="skeleton h-4 w-40 rounded" />
      <div className="skeleton h-3 w-24 rounded" />
    </div>
    <div className="skeleton h-5 w-20 rounded" />
  </div>
);

export default function TransactionList({ transactions, isLoading, onEdit, onDelete }) {
  if (isLoading) {
    return (
      <div className="card">
        {[...Array(5)].map((_, i) => <SkeletonRow key={i} />)}
      </div>
    );
  }

  if (!transactions || transactions.length === 0) {
    return (
      <div className="card flex flex-col items-center justify-center py-16 text-center">
        <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <ArrowUpRight size={24} className="text-gray-400" />
        </div>
        <h3 className="text-gray-700 font-medium mb-1">No transactions found</h3>
        <p className="text-gray-400 text-sm">Add your first transaction to get started</p>
      </div>
    );
  }

  return (
    <div className="card divide-y divide-gray-50">
      {transactions.map((t) => (
        <div key={t._id} className="flex items-center gap-3 py-3 group">
          {/* Icon */}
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

          {/* Details */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-800 truncate">{t.description}</p>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-gray-400">{t.category}</span>
              <span className="text-gray-200">·</span>
              <span className="text-xs text-gray-400">{formatDate(t.date)}</span>
              <span
                className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${
                  t.type === 'income'
                    ? 'bg-green-50 text-green-700'
                    : 'bg-red-50 text-red-600'
                }`}
              >
                {t.type}
              </span>
            </div>
          </div>

          {/* Amount */}
          <span
            className={`text-sm font-semibold flex-shrink-0 ${
              t.type === 'income' ? 'text-green-600' : 'text-red-500'
            }`}
          >
            {t.type === 'income' ? '+' : '-'}
            {formatCurrency(t.amount)}
          </span>

          {/* Actions — visible on hover */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
            <button
              onClick={() => onEdit(t)}
              className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Edit"
            >
              <Pencil size={14} />
            </button>
            <button
              onClick={() => onDelete(t)}
              className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
