import { useEffect, useState, useCallback } from 'react';
import { Plus, Download } from 'lucide-react';
import { useTransactions } from '../context/TransactionContext';
import TransactionList from '../components/expenses/TransactionList';
import TransactionModal from '../components/expenses/TransactionModal';
import TransactionFilters from '../components/expenses/TransactionFilters';
import DeleteModal from '../components/expenses/DeleteModal';
import { exportToCSV } from '../utils/formatters';

export default function TransactionsPage() {
  const {
    transactions,
    isLoading,
    error,
    fetchTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction,
    fetchSummary,
    refresh,
  } = useTransactions();

  const [filters, setFilters] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadTransactions = useCallback(() => {
    fetchTransactions(filters);
  }, [filters, refresh, fetchTransactions]);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
  };

  const openAdd = () => {
    setEditData(null);
    setModalOpen(true);
  };

  const openEdit = (transaction) => {
    setEditData(transaction);
    setModalOpen(true);
  };

  const handleSubmit = async (payload) => {
    if (editData) {
      await updateTransaction(editData._id, payload);
    } else {
      await createTransaction(payload);
    }
    fetchSummary();
  };

  const handleDelete = async (id) => {
    await deleteTransaction(id);
    setDeleteTarget(null);
    fetchSummary();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {transactions.length > 0 && (
            <button
              onClick={() => exportToCSV(transactions)}
              className="btn-secondary flex items-center gap-2 text-sm"
            >
              <Download size={16} />
              <span className="hidden sm:inline">Export CSV</span>
            </button>
          )}
          <button onClick={openAdd} className="btn-primary flex items-center gap-2 text-sm">
            <Plus size={16} />
            <span className="hidden sm:inline">Add Transaction</span>
            <span className="sm:hidden">Add</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <TransactionFilters onFilter={handleFilter} />

      {/* Error */}
      {error && (
        <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {error}
        </div>
      )}

      {/* List */}
      <TransactionList
        transactions={transactions}
        isLoading={isLoading}
        onEdit={openEdit}
        onDelete={(t) => setDeleteTarget(t)}
      />

      {/* Add/Edit Modal */}
      <TransactionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        editData={editData}
      />

      {/* Delete Modal */}
      <DeleteModal
        isOpen={!!deleteTarget}
        transaction={deleteTarget}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
