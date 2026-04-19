import React from 'react';
import { useApp } from '../store';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer = () => {
  const { toasts, hideToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map(toast => (
        <div 
          key={toast.id} 
          className={`flex items-center p-4 rounded-xl shadow-lg border animate-in slide-in-from-bottom-5 fade-in duration-300 ${
            toast.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' : 
            toast.type === 'error' ? 'bg-red-50 border-red-200 text-red-800' : 
            'bg-blue-50 border-blue-200 text-blue-800'
          }`}
        >
          {toast.type === 'success' && <CheckCircle className="w-5 h-5 mr-3 text-green-500" />}
          {toast.type === 'error' && <AlertCircle className="w-5 h-5 mr-3 text-red-500" />}
          {toast.type === 'info' && <Info className="w-5 h-5 mr-3 text-blue-500" />}
          <p className="font-medium text-sm mr-6">{toast.text}</p>
          <button 
            onClick={() => hideToast(toast.id)}
            className="ml-auto opacity-70 hover:opacity-100 transition-opacity"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
