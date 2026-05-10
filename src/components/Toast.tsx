import React from 'react';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Toast: React.FC = () => {
  const { toasts } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg text-sm font-medium animate-[slideInRight_0.3s_ease-out] ${
            toast.type === 'success'
              ? 'bg-green-600 text-white'
              : toast.type === 'error'
              ? 'bg-red-600 text-white'
              : 'bg-[#232f3e] dark:bg-gray-700 text-white'
          }`}
        >
          {toast.type === 'success' && <CheckCircle size={16} className="flex-shrink-0" />}
          {toast.type === 'error' && <AlertCircle size={16} className="flex-shrink-0" />}
          {toast.type === 'info' && <Info size={16} className="flex-shrink-0" />}
          <span className="flex-1">{toast.message}</span>
        </div>
      ))}
    </div>
  );
};

export default Toast;
