import React from 'react';
import {
  AlertCircle,
  Clock,
  FileEdit,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { ProductStatus } from '../types/batik';

export const StatusBadge: React.FC<{ status: ProductStatus }> = ({ status }) => {
  switch (status) {
    case 'Terverifikasi (Simulasi)':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#CFE3D6] bg-[#EEF5F0] px-2 py-0.5 text-[11px] font-medium text-[#23533A]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
          Terverifikasi (Simulasi)
        </span>
      );
    case 'Menunggu Verifikasi':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#EADBB3] bg-[#FBF6E8] px-2 py-0.5 text-[11px] font-medium text-[#7D5D1E]">
          <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
          Menunggu Verifikasi
        </span>
      );
    case 'Perlu Perbaikan':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#EED0CD] bg-[#FBEFEE] px-2 py-0.5 text-[11px] font-medium text-[#8A302B]">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
          Perlu Perbaikan
        </span>
      );
    case 'Ditolak':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#EED0CD] bg-[#FBEFEE] px-2 py-0.5 text-[11px] font-medium text-[#8A302B]">
          <XCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
          Ditolak
        </span>
      );
    case 'Draft':
    default:
      return (
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E6E1D8] bg-[#F3F1EC] px-2 py-0.5 text-[11px] font-medium text-[#5C5950]">
          <FileEdit className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
          Draft
        </span>
      );
  }
};

export const SimulationDataBadge: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <span
    className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-md border border-[#E6E1D8] bg-[#F7F5F0] px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.04em] text-[#765442] uppercase ${className}`}
  >
    DATA SIMULASI
  </span>
);

export const LedgerStatusBadge: React.FC<{
  recorded: boolean;
  needsUpdate?: boolean;
}> = ({ recorded, needsUpdate }) => {
  if (!recorded) {
    return (
      <span className="inline-flex items-center rounded-md border border-[#E6E1D8] bg-[#F3F1EC] px-2 py-0.5 text-[11px] font-medium text-[#5C5950]">
        Belum Tercatat
      </span>
    );
  }
  if (needsUpdate) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-[#EADBB3] bg-[#FBF6E8] px-2 py-0.5 text-[11px] font-medium text-[#7D5D1E]">
        <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
        Perlu Versi Baru
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#CFE3D6] bg-[#EEF5F0] px-2 py-0.5 text-[11px] font-medium text-[#23533A]">
      <ShieldCheck className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
      Tercatat SHA-256
    </span>
  );
};
