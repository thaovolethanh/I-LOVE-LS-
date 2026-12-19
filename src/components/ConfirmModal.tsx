import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ConfirmModalProps {
  isOpen: boolean;
  variant: 'danger' | 'warning';
  title: string;
  description: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  variant,
  title,
  description,
  confirmLabel,
  onCancel,
  onConfirm,
}) => {
  if (!isOpen) return null;

  const isDanger = variant === 'danger';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onCancel} />
      <div className="relative bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-200 fade-in">
        <div
          className={`w-11 h-11 rounded-full flex items-center justify-center mb-3 ${
            isDanger
              ? 'bg-red-100 text-crimson'
              : 'bg-amber-100 text-amberGold'
          }`}
        >
          {isDanger ? (
            <AlertTriangle className="w-6 h-6" />
          ) : (
            <RotateCcw className="w-6 h-6" />
          )}
        </div>
        <h3 className="text-lg font-bold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-600 mt-1.5">{description}</p>
        <div className="flex justify-end gap-2.5 mt-5">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
          >
            Hủy bỏ
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-4 py-2 rounded-xl text-white text-sm font-semibold cursor-pointer ${
              isDanger
                ? 'bg-crimson hover:bg-crimsonDark'
                : 'bg-amberGold hover:bg-amber-800'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
