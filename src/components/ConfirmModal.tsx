import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'primary';
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  title,
  description,
  confirmLabel = 'Konfirmasi',
  cancelLabel = 'Batal',
  variant = 'danger',
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#26251F]/40 p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="animate-enter w-full max-w-md rounded-lg border border-[#E6E1D8] bg-white p-6 shadow-[0_8px_24px_rgba(38,37,31,0.12)]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${
                variant === 'danger'
                  ? 'border-[#EED0CD] bg-[#FBEFEE] text-[#8A302B]'
                  : 'border-[#E6E1D8] bg-[#F7F5F0] text-[#303E59]'
              }`}
            >
              <AlertTriangle className="h-4 w-4" strokeWidth={1.75} />
            </div>
            <h3 className="text-base font-semibold text-[#26251F]">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md p-1 text-[#6B675C] transition-colors duration-150 hover:bg-[#F7F5F0] hover:text-[#26251F]"
            aria-label="Tutup dialog"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#6B675C]">
          {description}
        </p>

        <div className="mt-6 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md border border-[#E6E1D8] bg-white px-4 py-2 text-xs font-medium text-[#26251F] transition-colors duration-150 hover:bg-[#F7F5F0]"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`rounded-md px-4 py-2 text-xs font-medium text-white transition-colors duration-150 ${
              variant === 'danger'
                ? 'bg-[#8A302B] hover:bg-[#722622]'
                : 'bg-[#303E59] hover:bg-[#232E43]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
