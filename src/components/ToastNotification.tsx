import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
  XCircle,
} from 'lucide-react';
import { useBatik } from '../context/BatikContext';

export const ToastNotification: React.FC = () => {
  const { toasts, dismissToast } = useBatik();

  if (toasts.length === 0) return null;

  return (
    <div
      className="no-print fixed bottom-4 right-4 z-50 flex max-w-sm flex-col gap-2"
      role="status"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const styleMap = {
          success: 'border-[#CFE3D6] bg-white text-[#26251F]',
          error: 'border-[#EED0CD] bg-white text-[#26251F]',
          warning: 'border-[#EADBB3] bg-white text-[#26251F]',
          info: 'border-[#E6E1D8] bg-white text-[#26251F]',
        };

        const IconMap = {
          success: (
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-[#23533A]"
              strokeWidth={1.75}
            />
          ),
          error: (
            <XCircle
              className="h-4 w-4 shrink-0 text-[#8A302B]"
              strokeWidth={1.75}
            />
          ),
          warning: (
            <AlertTriangle
              className="h-4 w-4 shrink-0 text-[#7D5D1E]"
              strokeWidth={1.75}
            />
          ),
          info: (
            <Info
              className="h-4 w-4 shrink-0 text-[#303E59]"
              strokeWidth={1.75}
            />
          ),
        };

        return (
          <div
            key={toast.id}
            className={`animate-enter flex items-start gap-3 rounded-lg border p-3.5 shadow-[0_2px_8px_rgba(38,37,31,0.08)] ${styleMap[toast.type]}`}
          >
            <div className="mt-0.5">{IconMap[toast.type]}</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-[#26251F]">
                {toast.title}
              </p>
              {toast.description && (
                <p className="mt-0.5 text-xs leading-relaxed text-[#6B675C]">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="rounded-md p-1 text-[#6B675C] transition-colors duration-150 hover:bg-[#F7F5F0] hover:text-[#26251F]"
              aria-label="Tutup notifikasi"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
