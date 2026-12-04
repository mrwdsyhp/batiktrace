import React, { useState } from 'react';
import {
  Database,
  RefreshCw,
  RotateCcw,
  Save,
  ShieldAlert,
} from 'lucide-react';
import { useBatik } from '../context/BatikContext';
import { ConfirmModal } from '../components/ConfirmModal';

export const SettingsPage: React.FC = () => {
  const {
    settings,
    products,
    ledger,
    updateSettings,
    loadDemoData,
    resetAllData,
  } = useBatik();

  const [officerName, setOfficerName] = useState(settings.simulatedOfficerName);
  const [institutionName, setInstitutionName] = useState(
    settings.simulatedInstitutionName
  );
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      simulatedOfficerName:
        officerName.trim() || 'Petugas Pendamping IKM (Simulasi)',
      simulatedInstitutionName:
        institutionName.trim() ||
        'Dinas Perindustrian & Pendamping IKM Daerah (Simulasi)',
    });
  };

  return (
    <div className="animate-enter space-y-6">
      <div className="border-b border-[#E6E1D8] pb-5">
        <p className="text-[12px] font-medium text-[#765442]">
          Konfigurasi Lokal
        </p>
        <h1 className="mt-1 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#26251F] sm:text-[32px]">
          Settings
        </h1>
        <p className="mt-1 text-[14px] text-[#6B675C]">
          Kelola profil petugas simulasi dan data demonstrasi LocalStorage pada
          prototipe BATIKTRACE.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <form
          onSubmit={handleSaveSettings}
          className="space-y-4 rounded-lg border border-[#E6E1D8] bg-white p-6"
        >
          <div>
            <h2 className="text-sm font-semibold text-[#26251F]">
              Profil Petugas Verifikasi (Simulasi)
            </h2>
            <p className="mt-1 text-xs text-[#6B675C]">
              Nama ini digunakan secara bawaan saat mencatat simulasi verifikasi
              dan blok ledger SHA-256.
            </p>
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Nama Petugas Simulasi
            </label>
            <input
              type="text"
              value={officerName}
              onChange={(e) => setOfficerName(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#E6E1D8] px-3 py-2 text-xs text-[#26251F] focus:border-[#303E59] focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#26251F]">
              Lembaga Pendamping Simulasi
            </label>
            <input
              type="text"
              value={institutionName}
              onChange={(e) => setInstitutionName(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#E6E1D8] px-3 py-2 text-xs text-[#26251F] focus:border-[#303E59] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#303E59] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#232E43]"
          >
            <Save className="h-3.5 w-3.5" strokeWidth={1.75} />
            Simpan Pengaturan
          </button>
        </form>

        <div className="space-y-4 rounded-lg border border-[#E6E1D8] bg-white p-6">
          <div className="flex items-center gap-2">
            <Database className="h-[18px] w-[18px] text-[#303E59]" strokeWidth={1.75} />
            <h2 className="text-sm font-semibold text-[#26251F]">
              Manajemen Data Demonstrasi (LocalStorage)
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-md border border-[#E6E1D8] bg-[#F7F5F0] p-4 text-xs">
            <div>
              <span className="text-[#6B675C]">Produk Tersimpan</span>
              <p className="mt-0.5 text-xl font-bold text-[#26251F] tabular-nums">
                {products.length}
              </p>
            </div>
            <div>
              <span className="text-[#6B675C]">Blok Ledger SHA-256</span>
              <p className="mt-0.5 text-xl font-bold text-[#26251F] tabular-nums">
                {ledger.length}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-md border border-[#E6E1D8] bg-[#F7F5F0] p-3 text-xs text-[#6B675C]">
            <ShieldAlert
              className="mt-0.5 h-4 w-4 shrink-0 text-[#765442]"
              strokeWidth={1.75}
            />
            <p>
              Seluruh produk contoh berlabel{' '}
              <strong className="text-[#26251F]">DATA SIMULASI</strong> (Batik
              Tulis Parang Heritage, Batik Cap Kawung Natural, dan Batik
              Kombinasi Sekar Jagad).
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => loadDemoData(false)}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#303E59] px-3.5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#232E43]"
            >
              <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.75} />
              Muat Data Demo
            </button>
            <button
              type="button"
              onClick={() => loadDemoData(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#E6E1D8] bg-white px-3.5 py-2 text-xs font-medium text-[#26251F] transition-colors duration-150 hover:bg-[#F2EFE8]"
            >
              <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.75} />
              Pulihkan Kondisi Awal
            </button>
            <button
              type="button"
              onClick={() => setConfirmResetOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#EED0CD] bg-[#FBEFEE] px-3.5 py-2 text-xs font-medium text-[#8A302B] transition-colors duration-150 hover:bg-[#F6DFDD]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
              Reset Data Demo
            </button>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={confirmResetOpen}
        title="Konfirmasi Reset Data Demo"
        description="Apakah Anda yakin ingin menghapus seluruh produk dan catatan ledger simulasi dari LocalStorage? Tindakan ini tidak dapat dibatalkan, namun Anda dapat memuat ulang data demo kapan saja."
        confirmLabel="Ya, Hapus Semua Data"
        cancelLabel="Batal"
        onConfirm={() => {
          resetAllData();
          setConfirmResetOpen(false);
        }}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
};
