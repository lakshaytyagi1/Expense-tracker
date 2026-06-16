import { Trash2, Loader2 } from 'lucide-react';
import { useState } from 'react';

export default function DeleteModal({ isOpen, transaction, onConfirm, onCancel }) {
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen || !transaction) return null;

  const handleConfirm = async () => {
    setIsLoading(true);
    try {
      await onConfirm(transaction._id);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm z-10 p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-red-50 rounded-full mx-auto mb-4">
          <Trash2 size={22} className="text-red-500" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 text-center mb-1">Delete Transaction</h3>
        <p className="text-sm text-gray-500 text-center mb-6">
          Are you sure you want to delete{' '}
          <span className="font-medium text-gray-700">"{transaction.description}"</span>?
          This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="btn-secondary flex-1">
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={isLoading}
            className="btn-danger flex-1 flex items-center justify-center gap-2"
          >
            {isLoading && <Loader2 size={16} className="animate-spin" />}
            {isLoading ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
